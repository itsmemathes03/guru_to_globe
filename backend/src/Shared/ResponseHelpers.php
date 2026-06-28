<?php

declare(strict_types=1);

namespace App\Shared;

use Psr\Http\Message\ResponseInterface as Response;

class ResponseHelpers
{
    public static function json(Response $response, mixed $data, int $status = 200): Response
    {
        $response->getBody()->write(json_encode($data));
        return $response->withHeader('Content-Type', 'application/json')->withStatus($status);
    }

    public static function success(Response $response, mixed $data = null, string $message = 'Success'): Response
    {
        return self::json($response, ['success' => true, 'message' => $message, 'data' => $data]);
    }

    public static function error(Response $response, string $message, int $status = 400): Response
    {
        return self::json($response, ['success' => false, 'error' => $message], $status);
    }

    public static function paginated(Response $response, array $items, int $total, int $page, int $perPage): Response
    {
        return self::json($response, [
            'data' => $items,
            'total' => $total,
            'page' => $page,
            'perPage' => $perPage,
            'totalPages' => (int)ceil($total / $perPage),
        ]);
    }
}
