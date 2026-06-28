<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Ramsey\Uuid\Uuid;

return new class
{
    public function run()
    {
        $users = [
            [
                'full_name' => 'Jane Okafor',
                'email' => 'jane.okafor@school.edu',
                'username' => 'jane.okafor',
                'country' => 'Nigeria',
                'state' => 'Lagos',
                'city' => 'Lagos',
                'mobile' => '+2348010000001',
                'bio' => 'Experienced Biology teacher passionate about making science accessible to all students.',
                'gender' => 'female',
                'nationality' => 'Nigerian',
                'languages' => json_encode(['English', 'Yoruba', 'Igbo']),
                'professional_info' => [
                    'designation' => 'Senior Biology Teacher',
                    'institution' => 'Lagos State Model College',
                    'department' => 'Science Department',
                    'total_teaching_experience' => 12,
                    'industry_experience' => 2,
                    'areas_of_expertise' => json_encode(['Molecular Biology', 'Ecology', 'Genetics']),
                    'subjects_taught' => json_encode(['Biology', 'Integrated Science', 'Health Education']),
                    'grades_levels' => json_encode(['SS1', 'SS2', 'SS3']),
                    'employment_status' => 'Full-time',
                ],
                'educational_qualifications' => [
                    [
                        'degree' => 'B.Sc. Biology Education',
                        'specialization' => 'Biology Education',
                        'institution' => 'University of Lagos',
                        'university' => 'University of Lagos',
                        'year_of_completion' => '2012',
                        'grade' => 'Second Class Upper',
                    ],
                    [
                        'degree' => 'M.Sc. Molecular Biology',
                        'specialization' => 'Molecular Biology',
                        'institution' => 'University of Ibadan',
                        'university' => 'University of Ibadan',
                        'year_of_completion' => '2016',
                        'grade' => 'Distinction',
                    ],
                ],
                'teaching_methodology' => [
                    'teaching_philosophy' => 'Every student can learn science when given the right tools and encouragement.',
                    'methodologies_used' => json_encode(['Project-Based Learning', 'Inquiry-Based Learning', 'Flipped Classroom']),
                    'digital_tools' => json_encode(['Google Classroom', 'Kahoot!', 'Quizlet', 'Padlet']),
                    'ai_tools' => json_encode(['ChatGPT', 'Perplexity', 'Grammarly']),
                    'lms_platforms' => json_encode(['Google Classroom', 'Moodle', 'Edmodo']),
                    'online_teaching_experience' => '4 years of hybrid and fully online teaching during and after the pandemic.',
                    'classroom_management_techniques' => json_encode(['Positive Reinforcement', 'Collaborative Learning Groups', 'Clear Routines']),
                    'assessment_methods' => json_encode(['Formative Assessment', 'Project-Based Assessment', 'Peer Assessment', 'Portfolio']),
                ],
            ],
            [
                'full_name' => 'Emeka Nwachukwu',
                'email' => 'emeka.nwachukwu@school.edu',
                'username' => 'emeka.nwachukwu',
                'country' => 'Nigeria',
                'state' => 'Enugu',
                'city' => 'Enugu',
                'mobile' => '+2348020000002',
                'bio' => 'Mathematics teacher who believes in building strong foundations through problem-solving.',
                'gender' => 'male',
                'nationality' => 'Nigerian',
                'languages' => json_encode(['English', 'Igbo']),
                'professional_info' => [
                    'designation' => 'Mathematics Teacher',
                    'institution' => 'Enugu STEM Academy',
                    'department' => 'Mathematics Department',
                    'total_teaching_experience' => 8,
                    'industry_experience' => 3,
                    'areas_of_expertise' => json_encode(['Algebra', 'Calculus', 'Statistics']),
                    'subjects_taught' => json_encode(['Mathematics', 'Further Mathematics', 'Statistics']),
                    'grades_levels' => json_encode(['SS1', 'SS2', 'SS3']),
                    'employment_status' => 'Full-time',
                ],
                'educational_qualifications' => [
                    [
                        'degree' => 'B.Sc. Mathematics Education',
                        'specialization' => 'Mathematics Education',
                        'institution' => 'University of Nigeria, Nsukka',
                        'university' => 'University of Nigeria, Nsukka',
                        'year_of_completion' => '2015',
                        'grade' => 'First Class',
                    ],
                    [
                        'degree' => 'PGDE',
                        'specialization' => 'Education',
                        'institution' => 'National Teachers Institute',
                        'university' => 'National Teachers Institute',
                        'year_of_completion' => '2017',
                        'grade' => 'Distinction',
                    ],
                ],
                'teaching_methodology' => [
                    'teaching_philosophy' => 'Mathematics is not about memorization but about logical thinking and problem-solving.',
                    'methodologies_used' => json_encode(['Problem-Based Learning', 'Gamification', 'Direct Instruction']),
                    'digital_tools' => json_encode(['GeoGebra', 'Desmos', 'Microsoft Teams', 'Wolfram Alpha']),
                    'ai_tools' => json_encode(['ChatGPT', 'MathGPT', 'Symbolab']),
                    'lms_platforms' => json_encode(['Moodle', 'Google Classroom']),
                    'online_teaching_experience' => '3 years of online mathematics instruction using interactive tools.',
                    'classroom_management_techniques' => json_encode(['Structured Routines', 'Positive Discipline', 'Student Choice']),
                    'assessment_methods' => json_encode(['Weekly Quizzes', 'Problem Sets', 'Oral Presentations', 'Peer Review']),
                ],
            ],
            [
                'full_name' => 'Aisha Mohammed',
                'email' => 'aisha.mohammed@school.edu',
                'username' => 'aisha.mohammed',
                'country' => 'Ghana',
                'state' => 'Greater Accra',
                'city' => 'Accra',
                'mobile' => '+233201000003',
                'bio' => 'Dedicated English teacher fostering a love for literature and effective communication.',
                'gender' => 'female',
                'nationality' => 'Ghanaian',
                'languages' => json_encode(['English', 'Twi', 'Hausa']),
                'professional_info' => [
                    'designation' => 'Head of English Department',
                    'institution' => 'Accra Girls Senior High School',
                    'department' => 'English Department',
                    'total_teaching_experience' => 10,
                    'industry_experience' => null,
                    'areas_of_expertise' => json_encode(['Literature in English', 'Composition', 'Linguistics']),
                    'subjects_taught' => json_encode(['English Language', 'Literature in English', 'Communication Skills']),
                    'grades_levels' => json_encode(['SHS1', 'SHS2', 'SHS3']),
                    'employment_status' => 'Full-time',
                ],
                'educational_qualifications' => [
                    [
                        'degree' => 'B.A. English',
                        'specialization' => 'English Literature',
                        'institution' => 'University of Ghana',
                        'university' => 'University of Ghana',
                        'year_of_completion' => '2013',
                        'grade' => 'Second Class Upper',
                    ],
                    [
                        'degree' => 'M.A. English Education',
                        'specialization' => 'English Education',
                        'institution' => 'University of Cape Coast',
                        'university' => 'University of Cape Coast',
                        'year_of_completion' => '2018',
                        'grade' => 'Distinction',
                    ],
                ],
                'teaching_methodology' => [
                    'teaching_philosophy' => 'Language is the gateway to understanding the world; every student deserves that key.',
                    'methodologies_used' => json_encode(['Communicative Language Teaching', 'Task-Based Learning', 'Literature Circles']),
                    'digital_tools' => json_encode(['Google Docs', 'Canva', 'Flipgrid', 'Nearpod']),
                    'ai_tools' => json_encode(['Grammarly', 'Quillbot', 'ChatGPT']),
                    'lms_platforms' => json_encode(['Google Classroom', 'Schoology']),
                    'online_teaching_experience' => '5 years of blended learning experience with focus on writing instruction.',
                    'classroom_management_techniques' => json_encode(['Restorative Circles', 'Clear Expectations', 'Community Building']),
                    'assessment_methods' => json_encode(['Essay Portfolios', 'Rubric-Based Assessment', 'Peer Editing', 'Presentations']),
                ],
            ],
            [
                'full_name' => 'Kwame Mensah',
                'email' => 'kwame.mensah@school.edu',
                'username' => 'kwame.mensah',
                'country' => 'Ghana',
                'state' => 'Ashanti',
                'city' => 'Kumasi',
                'mobile' => '+233202000004',
                'bio' => 'Chemistry teacher who makes the periodic table come alive through hands-on experiments.',
                'gender' => 'male',
                'nationality' => 'Ghanaian',
                'languages' => json_encode(['English', 'Twi', 'Fante']),
                'professional_info' => [
                    'designation' => 'Chemistry Teacher',
                    'institution' => 'Kumasi High School',
                    'department' => 'Science Department',
                    'total_teaching_experience' => 6,
                    'industry_experience' => 4,
                    'areas_of_expertise' => json_encode(['Organic Chemistry', 'Physical Chemistry', 'Analytical Chemistry']),
                    'subjects_taught' => json_encode(['Chemistry', 'Integrated Science', 'Environmental Science']),
                    'grades_levels' => json_encode(['SHS1', 'SHS2', 'SHS3']),
                    'employment_status' => 'Full-time',
                ],
                'educational_qualifications' => [
                    [
                        'degree' => 'B.Sc. Chemistry',
                        'specialization' => 'Chemistry',
                        'institution' => 'Kwame Nkrumah University of Science and Technology',
                        'university' => 'Kwame Nkrumah University of Science and Technology',
                        'year_of_completion' => '2014',
                        'grade' => 'Second Class Upper',
                    ],
                    [
                        'degree' => 'M.Sc. Chemical Education',
                        'specialization' => 'Chemical Education',
                        'institution' => 'University of Education, Winneba',
                        'university' => 'University of Education, Winneba',
                        'year_of_completion' => '2019',
                        'grade' => 'Distinction',
                    ],
                ],
                'teaching_methodology' => [
                    'teaching_philosophy' => 'Chemistry is best learned by doing — lab work and experiments are non-negotiable.',
                    'methodologies_used' => json_encode(['Hands-On Labs', 'Inquiry-Based Learning', 'Demonstration Method']),
                    'digital_tools' => json_encode(['PhET Simulations', 'Labster', 'Google Meet', 'YouTube']),
                    'ai_tools' => json_encode(['ChatGPT', 'Wolfram Alpha', 'Perplexity']),
                    'lms_platforms' => json_encode(['Moodle', 'Google Classroom']),
                    'online_teaching_experience' => '2 years of virtual lab demonstrations during the pandemic.',
                    'classroom_management_techniques' => json_encode(['Safety-First Approach', 'Rotating Lab Groups', 'Clear Protocols']),
                    'assessment_methods' => json_encode(['Lab Reports', 'Practical Exams', 'Written Tests', 'Research Projects']),
                ],
            ],
            [
                'full_name' => 'Grace Wanjiku',
                'email' => 'grace.wanjiku@school.edu',
                'username' => 'grace.wanjiku',
                'country' => 'Kenya',
                'state' => 'Nairobi',
                'city' => 'Nairobi',
                'mobile' => '+254701000005',
                'bio' => 'Innovative Physics teacher integrating technology and real-world applications in the classroom.',
                'gender' => 'female',
                'nationality' => 'Kenyan',
                'languages' => json_encode(['English', 'Swahili', 'Kikuyu']),
                'professional_info' => [
                    'designation' => 'Physics Teacher',
                    'institution' => 'Nairobi School',
                    'department' => 'Science Department',
                    'total_teaching_experience' => 9,
                    'industry_experience' => 5,
                    'areas_of_expertise' => json_encode(['Mechanics', 'Electromagnetism', 'Thermodynamics']),
                    'subjects_taught' => json_encode(['Physics', 'Mathematics', 'Computer Studies']),
                    'grades_levels' => json_encode(['Form 1', 'Form 2', 'Form 3', 'Form 4']),
                    'employment_status' => 'Full-time',
                ],
                'educational_qualifications' => [
                    [
                        'degree' => 'B.Ed. Science (Physics/Maths)',
                        'specialization' => 'Physics and Mathematics',
                        'institution' => 'Kenyatta University',
                        'university' => 'Kenyatta University',
                        'year_of_completion' => '2014',
                        'grade' => 'First Class Honours',
                    ],
                    [
                        'degree' => 'M.Sc. Physics',
                        'specialization' => 'Physics',
                        'institution' => 'University of Nairobi',
                        'university' => 'University of Nairobi',
                        'year_of_completion' => '2019',
                        'grade' => 'Distinction',
                    ],
                ],
                'teaching_methodology' => [
                    'teaching_philosophy' => 'Physics explains the universe — my job is to show students how exciting that explanation can be.',
                    'methodologies_used' => json_encode(['Simulation-Based Learning', 'Problem-Based Learning', 'Modeling Instruction']),
                    'digital_tools' => json_encode(['PhET Simulations', 'Tracker Video Analysis', 'Arduino', 'Jupyter Notebooks']),
                    'ai_tools' => json_encode(['ChatGPT', 'Google Gemini', 'TensorFlow Playground']),
                    'lms_platforms' => json_encode(['Google Classroom', 'Edmodo']),
                    'online_teaching_experience' => '6 years of integrating simulations and digital labs in physics instruction.',
                    'classroom_management_techniques' => json_encode(['Stations Model', 'Hands-On Activities', 'Peer Tutoring']),
                    'assessment_methods' => json_encode(['Lab Practicals', 'Concept Maps', 'Problem-Solving Tests', 'Engineering Projects']),
                ],
            ],
            [
                'full_name' => 'Admin User',
                'email' => 'admin@gmail.com',
                'username' => 'admin',
                'country' => 'Nigeria',
                'state' => 'Lagos',
                'city' => 'Lagos',
                'mobile' => '+2348000000000',
                'bio' => 'Platform administrator for Guru To Globe.',
                'gender' => 'male',
                'nationality' => 'Nigerian',
                'languages' => json_encode(['English']),
                'professional_info' => [
                    'designation' => 'Platform Administrator',
                    'institution' => 'Guru To Globe',
                    'department' => 'Administration',
                    'total_teaching_experience' => 0,
                    'industry_experience' => 5,
                    'areas_of_expertise' => json_encode(['Platform Management', 'User Support']),
                    'subjects_taught' => json_encode([]),
                    'grades_levels' => json_encode([]),
                    'employment_status' => 'Full-time',
                ],
                'educational_qualifications' => [
                    [
                        'degree' => 'B.Sc. Computer Science',
                        'specialization' => 'Computer Science',
                        'institution' => 'University of Lagos',
                        'university' => 'University of Lagos',
                        'year_of_completion' => '2020',
                        'grade' => 'First Class',
                    ],
                ],
                'teaching_methodology' => [
                    'teaching_philosophy' => 'N/A',
                    'methodologies_used' => json_encode([]),
                    'digital_tools' => json_encode([]),
                    'ai_tools' => json_encode([]),
                    'lms_platforms' => json_encode([]),
                    'online_teaching_experience' => '',
                    'classroom_management_techniques' => json_encode([]),
                    'assessment_methods' => json_encode([]),
                ],
            ],
        ];

        $teacherRoleId = DB::table('roles')->where('name', 'teacher')->value('id');
        $adminRoleId = DB::table('roles')->where('name', 'admin')->value('id');

        foreach ($users as $data) {
            $isAdmin = $data['email'] === 'admin@gmail.com';
            $userId = DB::table('users')->insertGetId([
                'uuid' => Uuid::uuid4()->toString(),
                'full_name' => $data['full_name'],
                'email' => $data['email'],
                'password' => password_hash($isAdmin ? 'admin123' : 'password123', PASSWORD_BCRYPT),
                'profile_photo' => null,
                'gender' => $data['gender'],
                'dob' => null,
                'country' => $data['country'],
                'state' => $data['state'],
                'city' => $data['city'],
                'nationality' => $data['nationality'],
                'languages' => $data['languages'],
                'mobile' => $data['mobile'],
                'linkedin_url' => null,
                'personal_website' => null,
                'social_links' => null,
                'username' => $data['username'],
                'role' => $isAdmin ? 'admin' : 'teacher',
                'status' => 'active',
                'bio' => $data['bio'],
                'completed_sections' => 3,
                'total_sections' => 10,
                'profile_visibility' => 'published',
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);

            $roleId = $isAdmin ? $adminRoleId : $teacherRoleId;
            if ($roleId) {
                $exists = DB::table('user_roles')->where('user_id', $userId)->where('role_id', $roleId)->exists();
                if (!$exists) {
                    DB::table('user_roles')->insert(['user_id' => $userId, 'role_id' => $roleId]);
                }
            }

            $pi = $data['professional_info'];
            DB::table('professional_info')->insert([
                'user_id' => $userId,
                'designation' => $pi['designation'],
                'institution' => $pi['institution'],
                'department' => $pi['department'],
                'total_teaching_experience' => $pi['total_teaching_experience'],
                'industry_experience' => $pi['industry_experience'],
                'areas_of_expertise' => $pi['areas_of_expertise'],
                'subjects_taught' => $pi['subjects_taught'],
                'grades_levels' => $pi['grades_levels'],
                'employment_status' => $pi['employment_status'],
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);

            foreach ($data['educational_qualifications'] as $eq) {
                DB::table('educational_qualifications')->insert([
                    'user_id' => $userId,
                    'degree' => $eq['degree'],
                    'specialization' => $eq['specialization'],
                    'institution' => $eq['institution'],
                    'university' => $eq['university'],
                    'year_of_completion' => $eq['year_of_completion'],
                    'grade' => $eq['grade'],
                    'created_at' => date('Y-m-d H:i:s'),
                    'updated_at' => date('Y-m-d H:i:s'),
                ]);
            }

            $tm = $data['teaching_methodology'];
            DB::table('teaching_methodology')->insert([
                'user_id' => $userId,
                'teaching_philosophy' => $tm['teaching_philosophy'],
                'methodologies_used' => $tm['methodologies_used'],
                'digital_tools' => $tm['digital_tools'],
                'ai_tools' => $tm['ai_tools'],
                'lms_platforms' => $tm['lms_platforms'],
                'online_teaching_experience' => $tm['online_teaching_experience'],
                'classroom_management_techniques' => $tm['classroom_management_techniques'],
                'assessment_methods' => $tm['assessment_methods'],
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }

        echo "  Seeded 6 users with profiles\n";
    }
};
