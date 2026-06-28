<?php

declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;
use App\Shared\ValidationRules;

class ValidationRulesTest extends TestCase
{
    public function test_profile_sections_defined(): void
    {
        $sections = ValidationRules::$profileSections;
        $this->assertContains('basic_information', $sections);
        $this->assertContains('professional_information', $sections);
        $this->assertContains('educational_qualifications', $sections);
        $this->assertContains('teaching_methodology', $sections);
    }

    public function test_employment_statuses(): void
    {
        $statuses = ValidationRules::$employmentStatuses;
        $this->assertContains('full_time', $statuses);
        $this->assertContains('part_time', $statuses);
        $this->assertContains('contract', $statuses);
    }

    public function test_forum_types(): void
    {
        $types = ValidationRules::$forumTypes;
        $this->assertContains('discussion', $types);
        $this->assertContains('qa', $types);
    }

    public function test_resource_types(): void
    {
        $types = ValidationRules::$resourceTypes;
        $this->assertContains('ppt', $types);
        $this->assertContains('pdf', $types);
        $this->assertContains('worksheet', $types);
        $this->assertContains('video', $types);
        $this->assertContains('doc', $types);
    }

    public function test_ticket_statuses(): void
    {
        $statuses = ValidationRules::$ticketStatuses;
        $this->assertContains('open', $statuses);
        $this->assertContains('in_progress', $statuses);
        $this->assertContains('resolved', $statuses);
        $this->assertContains('closed', $statuses);
    }

    public function test_user_roles(): void
    {
        $roles = ValidationRules::$userRoles;
        $this->assertContains('teacher', $roles);
        $this->assertContains('moderator', $roles);
        $this->assertContains('admin', $roles);
        $this->assertContains('super_admin', $roles);
    }

    public function test_sanitize_strips_html(): void
    {
        $result = ValidationRules::sanitize('<script>alert("xss")</script>Hello');
        $this->assertSame('Hello', $result);
    }

    public function test_validate_email(): void
    {
        $this->assertTrue(ValidationRules::validateEmail('test@example.com'));
        $this->assertFalse(ValidationRules::validateEmail('not-an-email'));
    }
}
