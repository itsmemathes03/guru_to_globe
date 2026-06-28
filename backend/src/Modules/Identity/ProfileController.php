<?php

declare(strict_types=1);

namespace App\Modules\Identity;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Ramsey\Uuid\Uuid;
use App\Shared\ResponseHelpers;

class ProfileController
{
    private function fetchFullProfile(int|string $userId): ?object
    {
        $user = DB::table('users')->where('id', $userId)->first();
        if (!$user) {
            return null;
        }

        $professionalInfo = DB::table('professional_info')->where('user_id', $userId)->first();
        $educationalQualifications = DB::table('educational_qualifications')->where('user_id', $userId)->get()->toArray();
        $teachingMethodology = DB::table('teaching_methodology')->where('user_id', $userId)->first();
        $researchPublications = DB::table('research_publications')->where('user_id', $userId)->get()->toArray();
        $sponsoredProjects = DB::table('sponsored_projects')->where('user_id', $userId)->get()->toArray();
        $certifications = DB::table('certifications')->where('user_id', $userId)->get()->toArray();
        $awards = DB::table('awards')->where('user_id', $userId)->get()->toArray();
        $professionalMemberships = DB::table('professional_memberships')->where('user_id', $userId)->get()->toArray();
        $introVideos = DB::table('intro_videos')->where('user_id', $userId)->first();

        return (object)[
            'user' => $user,
            'professional_info' => $professionalInfo,
            'educational_qualifications' => $educationalQualifications,
            'teaching_methodology' => $teachingMethodology,
            'research_publications' => $researchPublications,
            'sponsored_projects' => $sponsoredProjects,
            'certifications' => $certifications,
            'awards' => $awards,
            'professional_memberships' => $professionalMemberships,
            'intro_videos' => $introVideos,
        ];
    }

    private function formatProfile(object $profile): array
    {
        $user = $profile->user;

        return [
            'id' => $user->id,
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'email' => $user->email,
                'full_name' => $user->full_name,
                'profile_photo_url' => $user->profile_photo,
                'gender' => $user->gender,
                'date_of_birth' => $user->dob,
                'country' => $user->country,
                'state' => $user->state,
                'city' => $user->city,
                'nationality' => $user->nationality,
                'languages' => $user->languages ? json_decode($user->languages, true) : null,
                'mobile' => $user->mobile,
                'linkedin_url' => $user->linkedin_url,
                'personal_website' => $user->personal_website,
                'social_links' => $user->social_links ? json_decode($user->social_links, true) : null,
                'bio' => $user->bio,
                'visibility' => $user->profile_visibility,
                'status' => $user->status,
                'joined_at' => $user->created_at,
                'last_login_at' => $user->updated_at,
            ],
            'completed_sections' => $user->completed_sections ?? 0,
            'total_sections' => $user->total_sections ?? 10,
            'professional_info' => $profile->professional_info ? [
                'id' => $profile->professional_info->id,
                'designation' => $profile->professional_info->designation,
                'institution' => $profile->professional_info->institution,
                'department' => $profile->professional_info->department,
                'total_teaching_experience' => $profile->professional_info->total_teaching_experience,
                'industry_experience' => $profile->professional_info->industry_experience,
                'areas_of_expertise' => $profile->professional_info->areas_of_expertise ? json_decode($profile->professional_info->areas_of_expertise, true) : null,
                'subjects_taught' => $profile->professional_info->subjects_taught ? json_decode($profile->professional_info->subjects_taught, true) : null,
                'grades_levels' => $profile->professional_info->grades_levels ? json_decode($profile->professional_info->grades_levels, true) : null,
                'employment_status' => $profile->professional_info->employment_status,
            ] : null,
            'educational_qualifications' => array_map(function ($eq) {
                return [
                    'id' => $eq->id,
                    'degree' => $eq->degree,
                    'specialization' => $eq->specialization,
                    'institution' => $eq->institution,
                    'university' => $eq->university,
                    'year_of_completion' => $eq->year_of_completion,
                    'grade' => $eq->grade,
                ];
            }, $profile->educational_qualifications),
            'teaching_methodology' => $profile->teaching_methodology ? [
                'id' => $profile->teaching_methodology->id,
                'teaching_philosophy' => $profile->teaching_methodology->teaching_philosophy,
                'methodologies_used' => $profile->teaching_methodology->methodologies_used ? json_decode($profile->teaching_methodology->methodologies_used, true) : null,
                'digital_tools' => $profile->teaching_methodology->digital_tools ? json_decode($profile->teaching_methodology->digital_tools, true) : null,
                'ai_tools' => $profile->teaching_methodology->ai_tools ? json_decode($profile->teaching_methodology->ai_tools, true) : null,
                'lms_platforms' => $profile->teaching_methodology->lms_platforms ? json_decode($profile->teaching_methodology->lms_platforms, true) : null,
                'online_teaching_experience' => $profile->teaching_methodology->online_teaching_experience,
                'classroom_management_techniques' => $profile->teaching_methodology->classroom_management_techniques ? json_decode($profile->teaching_methodology->classroom_management_techniques, true) : null,
                'assessment_methods' => $profile->teaching_methodology->assessment_methods ? json_decode($profile->teaching_methodology->assessment_methods, true) : null,
            ] : null,
            'research_publications' => array_map(function ($pub) {
                return [
                    'id' => $pub->id,
                    'title' => $pub->title,
                    'journal' => $pub->journal,
                    'year' => $pub->year,
                    'doi' => $pub->doi,
                    'research_area' => $pub->research_area,
                    'publication_url' => $pub->publication_url,
                ];
            }, $profile->research_publications),
            'sponsored_projects' => array_map(function ($sp) {
                return [
                    'id' => $sp->id,
                    'title' => $sp->title,
                    'funding_agency' => $sp->funding_agency,
                    'amount' => $sp->amount,
                    'duration' => $sp->duration,
                    'role' => $sp->role,
                    'description' => $sp->description,
                    'status' => $sp->status,
                ];
            }, $profile->sponsored_projects),
            'certifications' => array_map(function ($cert) {
                return [
                    'id' => $cert->id,
                    'name' => $cert->name,
                    'issuer' => $cert->issuer,
                    'issue_date' => $cert->issue_date,
                    'expiry_date' => $cert->expiry_date,
                    'certificate_file_url' => $cert->certificate_file_url,
                ];
            }, $profile->certifications),
            'awards' => array_map(function ($award) {
                return [
                    'id' => $award->id,
                    'name' => $award->name,
                    'organization' => $award->organization,
                    'year' => $award->year,
                    'description' => $award->description,
                ];
            }, $profile->awards),
            'professional_memberships' => array_map(function ($pm) {
                return [
                    'id' => $pm->id,
                    'org_name' => $pm->org_name,
                    'membership_no' => $pm->membership_no,
                    'type' => $pm->type,
                    'validity' => $pm->validity,
                ];
            }, $profile->professional_memberships),
            'intro_videos' => $profile->intro_videos ? [
                'id' => $profile->intro_videos->id,
                'youtube_url' => $profile->intro_videos->youtube_url,
                'vimeo_url' => $profile->intro_videos->vimeo_url,
                'direct_upload_url' => $profile->intro_videos->direct_upload_url,
            ] : null,
        ];
    }

    public function myProfile(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');
        $profile = $this->fetchFullProfile($userId);

        if (!$profile) {
            return ResponseHelpers::error($response, 'User not found', 404);
        }

        return ResponseHelpers::success($response, $this->formatProfile($profile));
    }

    public function view(Request $request, Response $response, array $args): Response
    {
        $username = $args['username'] ?? '';
        if ($username === '') {
            return ResponseHelpers::error($response, 'Username is required', 400);
        }

        $user = DB::table('users')->where('username', $username)->first();
        if (!$user) {
            return ResponseHelpers::error($response, 'User not found', 404);
        }

        $profile = $this->fetchFullProfile($user->id);
        if (!$profile) {
            return ResponseHelpers::error($response, 'User not found', 404);
        }

        return ResponseHelpers::success($response, $this->formatProfile($profile));
    }

    public function update(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');
        $body = $request->getParsedBody();

        if (empty($body)) {
            return ResponseHelpers::error($response, 'No data provided');
        }

        $allowedUserFields = [
            'full_name', 'profile_photo', 'gender', 'dob',
            'country', 'state', 'city', 'nationality', 'languages',
            'mobile', 'linkedin_url', 'personal_website', 'social_links', 'bio',
        ];

        $userUpdate = array_intersect_key($body, array_flip($allowedUserFields));
        if (!empty($userUpdate)) {
            if (isset($userUpdate['languages']) && is_array($userUpdate['languages'])) {
                $userUpdate['languages'] = json_encode($userUpdate['languages']);
            }
            if (isset($userUpdate['social_links']) && is_array($userUpdate['social_links'])) {
                $userUpdate['social_links'] = json_encode($userUpdate['social_links']);
            }
            DB::table('users')->where('id', $userId)->update($userUpdate);
        }

        if (isset($body['professional_information'])) {
            $pi = $body['professional_information'];
            $piData = [
                'designation' => $pi['designation'] ?? '',
                'institution' => $pi['institution'] ?? '',
                'department' => $pi['department'] ?? null,
                'total_teaching_experience' => $pi['total_teaching_experience'] ?? 0,
                'industry_experience' => $pi['industry_experience'] ?? 0,
                'areas_of_expertise' => isset($pi['areas_of_expertise']) ? json_encode($pi['areas_of_expertise']) : null,
                'subjects_taught' => isset($pi['subjects_taught']) ? json_encode($pi['subjects_taught']) : null,
                'grades_levels' => isset($pi['grades_levels']) ? json_encode($pi['grades_levels']) : null,
                'employment_status' => $pi['employment_status'] ?? 'full_time',
            ];

            $existing = DB::table('professional_info')->where('user_id', $userId)->first();
            if ($existing) {
                DB::table('professional_info')->where('user_id', $userId)->update($piData);
            } else {
                $piData['user_id'] = $userId;
                DB::table('professional_info')->insert($piData);
            }
        }

        if (isset($body['educational_qualifications'])) {
            DB::table('educational_qualifications')->where('user_id', $userId)->delete();
            $records = $body['educational_qualifications'];
            if (is_array($records) && !empty($records)) {
                $inserts = array_map(function ($eq) use ($userId) {
                    return [
                        'user_id' => $userId,
                        'degree' => $eq['degree'] ?? '',
                        'specialization' => $eq['specialization'] ?? '',
                        'institution' => $eq['institution'] ?? '',
                        'university' => $eq['university'] ?? '',
                        'year_of_completion' => $eq['year_of_completion'] ?? date('Y'),
                        'grade' => $eq['grade'] ?? null,
                    ];
                }, $records);
                DB::table('educational_qualifications')->insert($inserts);
            }
        }

        if (isset($body['teaching_methodology'])) {
            $tm = $body['teaching_methodology'];
            $tmData = [
                'teaching_philosophy' => $tm['teaching_philosophy'] ?? null,
                'methodologies_used' => isset($tm['methodologies_used']) ? json_encode($tm['methodologies_used']) : null,
                'digital_tools' => isset($tm['digital_tools']) ? json_encode($tm['digital_tools']) : null,
                'ai_tools' => isset($tm['ai_tools']) ? json_encode($tm['ai_tools']) : null,
                'lms_platforms' => isset($tm['lms_platforms']) ? json_encode($tm['lms_platforms']) : null,
                'online_teaching_experience' => $tm['online_teaching_experience'] ?? null,
                'classroom_management_techniques' => isset($tm['classroom_management_techniques']) ? json_encode($tm['classroom_management_techniques']) : null,
                'assessment_methods' => isset($tm['assessment_methods']) ? json_encode($tm['assessment_methods']) : null,
            ];

            $existing = DB::table('teaching_methodology')->where('user_id', $userId)->first();
            if ($existing) {
                DB::table('teaching_methodology')->where('user_id', $userId)->update($tmData);
            } else {
                $tmData['user_id'] = $userId;
                DB::table('teaching_methodology')->insert($tmData);
            }
        }

        if (isset($body['research_publications'])) {
            DB::table('research_publications')->where('user_id', $userId)->delete();
            $records = $body['research_publications'];
            if (is_array($records) && !empty($records)) {
                $inserts = array_map(function ($pub) use ($userId) {
                    return [
                        'user_id' => $userId,
                        'title' => $pub['title'] ?? '',
                        'journal' => $pub['journal'] ?? '',
                        'year' => $pub['year'] ?? date('Y'),
                        'doi' => $pub['doi'] ?? null,
                        'research_area' => $pub['research_area'] ?? '',
                        'publication_url' => $pub['publication_url'] ?? null,
                    ];
                }, $records);
                DB::table('research_publications')->insert($inserts);
            }
        }

        if (isset($body['sponsored_projects'])) {
            DB::table('sponsored_projects')->where('user_id', $userId)->delete();
            $records = $body['sponsored_projects'];
            if (is_array($records) && !empty($records)) {
                $inserts = array_map(function ($sp) use ($userId) {
                    return [
                        'user_id' => $userId,
                        'title' => $sp['title'] ?? '',
                        'funding_agency' => $sp['funding_agency'] ?? '',
                        'amount' => $sp['amount'] ?? null,
                        'duration' => $sp['duration'] ?? null,
                        'role' => $sp['role'] ?? null,
                        'description' => $sp['description'] ?? null,
                        'status' => $sp['status'] ?? 'ongoing',
                    ];
                }, $records);
                DB::table('sponsored_projects')->insert($inserts);
            }
        }

        if (isset($body['certifications'])) {
            DB::table('certifications')->where('user_id', $userId)->delete();
            $records = $body['certifications'];
            if (is_array($records) && !empty($records)) {
                $inserts = array_map(function ($cert) use ($userId) {
                    return [
                        'user_id' => $userId,
                        'name' => $cert['name'] ?? '',
                        'issuer' => $cert['issuer'] ?? '',
                        'issue_date' => $cert['issue_date'] ?? date('Y-m-d'),
                        'expiry_date' => $cert['expiry_date'] ?? null,
                        'certificate_file_url' => $cert['certificate_file_url'] ?? null,
                    ];
                }, $records);
                DB::table('certifications')->insert($inserts);
            }
        }

        if (isset($body['awards'])) {
            DB::table('awards')->where('user_id', $userId)->delete();
            $records = $body['awards'];
            if (is_array($records) && !empty($records)) {
                $inserts = array_map(function ($award) use ($userId) {
                    return [
                        'user_id' => $userId,
                        'name' => $award['name'] ?? '',
                        'organization' => $award['organization'] ?? '',
                        'year' => $award['year'] ?? date('Y'),
                        'description' => $award['description'] ?? null,
                    ];
                }, $records);
                DB::table('awards')->insert($inserts);
            }
        }

        if (isset($body['professional_memberships'])) {
            DB::table('professional_memberships')->where('user_id', $userId)->delete();
            $records = $body['professional_memberships'];
            if (is_array($records) && !empty($records)) {
                $inserts = array_map(function ($pm) use ($userId) {
                    return [
                        'user_id' => $userId,
                        'org_name' => $pm['org_name'] ?? '',
                        'membership_no' => $pm['membership_no'] ?? null,
                        'type' => $pm['type'] ?? null,
                        'validity' => $pm['validity'] ?? null,
                    ];
                }, $records);
                DB::table('professional_memberships')->insert($inserts);
            }
        }

        if (isset($body['intro_videos'])) {
            $iv = $body['intro_videos'];
            $ivData = [
                'youtube_url' => $iv['youtube_url'] ?? null,
                'vimeo_url' => $iv['vimeo_url'] ?? null,
                'direct_upload_url' => $iv['direct_upload_url'] ?? null,
            ];

            $existing = DB::table('intro_videos')->where('user_id', $userId)->first();
            if ($existing) {
                DB::table('intro_videos')->where('user_id', $userId)->update($ivData);
            } else {
                $ivData['user_id'] = $userId;
                DB::table('intro_videos')->insert($ivData);
            }
        }

        $profile = $this->fetchFullProfile($userId);
        return ResponseHelpers::success($response, $this->formatProfile($profile), 'Profile updated');
    }

    public function saveDraft(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');
        $body = $request->getParsedBody();
        $section = $body['section'] ?? '';
        $data = $body['data'] ?? null;

        if ($section === '' || $data === null) {
            return ResponseHelpers::error($response, 'section and data are required');
        }

        if (!DB::schema()->hasTable('profile_drafts')) {
            DB::schema()->create('profile_drafts', function ($table) {
                $table->string('id', 36)->primary();
                $table->string('user_id', 36);
                $table->string('section', 100);
                $table->json('data');
                $table->timestamps();
                $table->unique(['user_id', 'section']);
            });
        }

        $existing = DB::table('profile_drafts')
            ->where('user_id', $userId)
            ->where('section', $section)
            ->first();

        $encoded = json_encode($data);

        if ($existing) {
            DB::table('profile_drafts')
                ->where('user_id', $userId)
                ->where('section', $section)
                ->update([
                    'data' => $encoded,
                    'updated_at' => date('Y-m-d H:i:s'),
                ]);
        } else {
            DB::table('profile_drafts')->insert([
                'user_id' => $userId,
                'section' => $section,
                'data' => $encoded,
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }

        return ResponseHelpers::success($response, null, 'Draft saved');
    }

    public function publish(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');

        $user = DB::table('users')->where('id', $userId)->first();
        if (!$user) {
            return ResponseHelpers::error($response, 'User not found', 404);
        }

        DB::table('users')->where('id', $userId)->update([
            'profile_visibility' => 'published',
        ]);

        return ResponseHelpers::success($response, null, 'Profile published');
    }
}
