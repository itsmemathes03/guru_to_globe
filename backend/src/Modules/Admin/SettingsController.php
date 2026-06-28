<?php

declare(strict_types=1);

namespace App\Modules\Admin;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;

class SettingsController
{
    public function list(Request $request, Response $response): Response
    {
        $rows = DB::table('system_settings')->get();

        $settings = [];
        foreach ($rows as $row) {
            $settings[$row->key] = $row->value;
        }

        return ResponseHelpers::success($response, $settings);
    }

    public function update(Request $request, Response $response): Response
    {
        $data = $request->getParsedBody();

        foreach ($data as $key => $value) {
            DB::table('system_settings')->updateOrInsert(
                ['key' => $key],
                ['value' => is_array($value) ? json_encode($value) : (string)$value]
            );
        }

        return ResponseHelpers::success($response, null, 'Settings updated');
    }
}
