<?php

declare(strict_types=1);

namespace App\Modules\Recognition;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;

class BadgeController
{
    public function list(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');

        $badges = DB::table('badges')
            ->orderBy('created_at', 'desc')
            ->get();

        if ($userId) {
            $userBadges = DB::table('user_badges')
                ->where('user_id', $userId)
                ->get()
                ->keyBy('badge_id');

            foreach ($badges as $badge) {
                if ($userBadges->has($badge->id)) {
                    $badge->earned = true;
                    $badge->earnedAt = $userBadges->get($badge->id)->earned_at;
                } else {
                    $badge->earned = false;
                    $badge->earnedAt = null;
                }
            }
        }

        return ResponseHelpers::success($response, $badges);
    }
}
