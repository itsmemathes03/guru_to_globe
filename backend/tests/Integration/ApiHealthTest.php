<?php

declare(strict_types=1);

namespace Tests\Integration;

use PHPUnit\Framework\TestCase;
use Slim\Factory\AppFactory;
use DI\Container;
use Psr\Http\Message\ServerRequestInterface;
use Slim\Psr7\Factory\ServerRequestFactory;
use Slim\Psr7\Factory\ResponseFactory;

class ApiHealthTest extends TestCase
{
    public function test_health_endpoint_returns_ok(): void
    {
        $container = new Container();
        $app = AppFactory::createFromContainer($container);

        require __DIR__ . '/../../src/routes.php';

        $request = (new ServerRequestFactory())->createServerRequest('GET', '/api/health');
        $response = $app->handle($request);

        $this->assertEquals(200, $response->getStatusCode());
        $body = json_decode((string) $response->getBody(), true);
        $this->assertEquals('ok', $body['status']);
    }
}
