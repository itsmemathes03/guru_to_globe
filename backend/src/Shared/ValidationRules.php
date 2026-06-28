<?php

declare(strict_types=1);

namespace App\Shared;

class ValidationRules
{
    public static array $profileSections = [
        'basic_information', 'professional_information', 'educational_qualifications',
        'teaching_methodology', 'research_publications', 'sponsored_projects',
        'certifications', 'awards', 'professional_memberships', 'introduction_video',
    ];

    public static array $employmentStatuses = ['full_time', 'part_time', 'contract', 'substitute', 'retired', 'other'];

    public static array $forumTypes = ['discussion', 'qa'];

    public static array $groupTypes = ['subject', 'school', 'region'];

    public static array $groupVisibility = ['public', 'private'];

    public static array $resourceTypes = ['ppt', 'pdf', 'worksheet', 'video', 'doc'];

    public static array $eventTypes = ['webinar', 'workshop', 'conference'];

    public static array $ticketStatuses = ['open', 'in_progress', 'resolved', 'closed'];

    public static array $ticketPriorities = ['low', 'medium', 'high'];

    public static array $chatStatuses = ['waiting', 'active', 'closed'];

    public static array $userRoles = ['teacher', 'moderator', 'admin', 'super_admin'];

    public static array $userStatuses = ['active', 'suspended', 'pending'];

    public static function sanitize(mixed $value): string
    {
        $str = trim((string)$value);
        $str = preg_replace('/<script\b[^>]*>(.*?)<\/script>/is', '', $str);
        $str = preg_replace('/<[^>]+>/', '', $str);
        return htmlspecialchars($str, ENT_QUOTES, 'UTF-8');
    }

    public static function validateEmail(string $email): bool
    {
        return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
    }
}
