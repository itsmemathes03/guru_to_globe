<?php

declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;

class HealthTest extends TestCase
{
    public function test_php_version_meets_requirement(): void
    {
        $this->assertTrue(PHP_VERSION_ID >= 80200, 'PHP 8.2+ required');
    }

    public function test_required_extensions_loaded(): void
    {
        $required = ['pdo', 'pdo_mysql', 'mbstring'];
        foreach ($required as $ext) {
            $this->assertTrue(extension_loaded($ext), "Extension {$ext} not loaded");
        }
    }
}
