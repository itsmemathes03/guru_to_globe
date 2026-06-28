<?php

declare(strict_types=1);

use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Middleware\AuthMiddleware;
use App\Modules\Auth\AuthController;
use App\Modules\Identity\ProfileController;
use App\Modules\Identity\DirectoryController;
use App\Modules\Community\ForumController;
use App\Modules\Community\GroupController;
use App\Modules\Community\MessageController;
use App\Modules\Community\AnnouncementController;
use App\Modules\Learning\ResourceController;
use App\Modules\Learning\LessonPlanController;
use App\Modules\Learning\EventController;
use App\Modules\Learning\KnowledgeBaseController;
use App\Modules\Recognition\BadgeController;
use App\Modules\Recognition\PointsController;
use App\Modules\Recognition\LeaderboardController;
use App\Modules\Admin\AdminController;
use App\Modules\Admin\AdminUserController;
use App\Modules\Admin\ContentController;
use App\Modules\Admin\ReportController;
use App\Modules\Admin\SettingsController;
use App\Modules\Support\TicketController;
use App\Modules\Support\GuideController;

// Health check
$app->get('/api/health', function (Request $request, Response $response) {
    $response->getBody()->write(json_encode(['status' => 'ok', 'timestamp' => time()]));
    return $response->withHeader('Content-Type', 'application/json');
});

// Auth
$app->post('/api/auth/register', [AuthController::class, 'register']);
$app->post('/api/auth/login', [AuthController::class, 'login']);
$app->post('/api/auth/refresh', [AuthController::class, 'refresh']);
$app->post('/api/auth/logout', [AuthController::class, 'logout'])->add(new AuthMiddleware());

// Profile (static routes must precede variable routes)
$app->get('/api/profile/me', [ProfileController::class, 'myProfile'])->add(new AuthMiddleware());
$app->put('/api/profile/me', [ProfileController::class, 'update'])->add(new AuthMiddleware());
$app->post('/api/profile/me/draft', [ProfileController::class, 'saveDraft'])->add(new AuthMiddleware());
$app->post('/api/profile/me/publish', [ProfileController::class, 'publish'])->add(new AuthMiddleware());
$app->get('/api/profile/{username}', [ProfileController::class, 'view']);

// Directory
$app->get('/api/directory', [DirectoryController::class, 'search']);

// Forums
$app->get('/api/forums', [ForumController::class, 'list']);
$app->get('/api/forums/{id}', [ForumController::class, 'view']);
$app->post('/api/forums', [ForumController::class, 'create'])->add(new AuthMiddleware());
$app->post('/api/forums/{id}/posts', [ForumController::class, 'createPost'])->add(new AuthMiddleware());
$app->post('/api/forums/posts/{postId}/like', [ForumController::class, 'toggleLike'])->add(new AuthMiddleware());

// Groups
$app->get('/api/groups', [GroupController::class, 'list']);
$app->get('/api/groups/{id}', [GroupController::class, 'view']);
$app->post('/api/groups', [GroupController::class, 'create'])->add(new AuthMiddleware());
$app->post('/api/groups/{id}/join', [GroupController::class, 'join'])->add(new AuthMiddleware());

// Messages
$app->get('/api/messages', [MessageController::class, 'list'])->add(new AuthMiddleware());
$app->post('/api/messages', [MessageController::class, 'send'])->add(new AuthMiddleware());

// Announcements
$app->get('/api/announcements', [AnnouncementController::class, 'list']);
$app->post('/api/announcements', [AnnouncementController::class, 'create'])->add(new AuthMiddleware());

// Resources
$app->get('/api/resources', [ResourceController::class, 'list']);
$app->post('/api/resources', [ResourceController::class, 'create'])->add(new AuthMiddleware());
$app->get('/api/resources/{id}/download', [ResourceController::class, 'download']);

// Lesson Plans
$app->get('/api/lesson-plans', [LessonPlanController::class, 'list']);
$app->post('/api/lesson-plans', [LessonPlanController::class, 'create'])->add(new AuthMiddleware());
$app->put('/api/lesson-plans/{id}', [LessonPlanController::class, 'update'])->add(new AuthMiddleware());

// Events
$app->get('/api/events', [EventController::class, 'list']);
$app->post('/api/events', [EventController::class, 'create'])->add(new AuthMiddleware());
$app->post('/api/events/{id}/register', [EventController::class, 'register'])->add(new AuthMiddleware());

// Knowledge Base
$app->get('/api/knowledge-base', [KnowledgeBaseController::class, 'list']);

// Recognition
$app->get('/api/badges', [BadgeController::class, 'list']);
$app->get('/api/points', [PointsController::class, 'ledger'])->add(new AuthMiddleware());
$app->get('/api/points/total', [PointsController::class, 'total'])->add(new AuthMiddleware());
$app->get('/api/leaderboard', [LeaderboardController::class, 'list']);

// Admin
$app->get('/api/admin/stats', [AdminController::class, 'dashboard'])->add(new AuthMiddleware());
$app->get('/api/admin/users', [AdminUserController::class, 'list'])->add(new AuthMiddleware());
$app->put('/api/admin/users/{id}', [AdminUserController::class, 'update'])->add(new AuthMiddleware());
$app->get('/api/admin/content/reported', [ContentController::class, 'reported'])->add(new AuthMiddleware());
$app->post('/api/admin/content/{id}/action', [ContentController::class, 'takeAction'])->add(new AuthMiddleware());
$app->get('/api/admin/reports', [ReportController::class, 'list'])->add(new AuthMiddleware());
$app->get('/api/admin/settings', [SettingsController::class, 'list'])->add(new AuthMiddleware());
$app->put('/api/admin/settings', [SettingsController::class, 'update'])->add(new AuthMiddleware());

// Support
$app->get('/api/support/tickets', [TicketController::class, 'list'])->add(new AuthMiddleware());
$app->post('/api/support/tickets', [TicketController::class, 'create'])->add(new AuthMiddleware());
$app->get('/api/support/tickets/{id}', [TicketController::class, 'view'])->add(new AuthMiddleware());
$app->post('/api/support/tickets/{id}/reply', [TicketController::class, 'reply'])->add(new AuthMiddleware());
$app->get('/api/support/articles', [GuideController::class, 'list']);
