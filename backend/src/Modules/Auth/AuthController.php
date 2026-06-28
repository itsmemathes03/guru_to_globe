<?php

declare(strict_types=1);

namespace App\Modules\Auth;

use Firebase\JWT\JWT;
use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Ramsey\Uuid\Uuid;
use App\Shared\ResponseHelpers;

class AuthController
{
    private function createAccessToken(int|string $userId, string $role): string
    {
        $secret = $_ENV['JWT_SECRET'] ?? 'guru-dev-jwt-secret-key-for-2026-long';
        $expiry = (int)($_ENV['JWT_EXPIRY'] ?? 3600);
        $now = time();
        $payload = [
            'iss' => $_ENV['JWT_ISSUER'] ?? 'guru-to-globe',
            'sub' => $userId,
            'role' => $role,
            'iat' => $now,
            'exp' => $now + $expiry,
        ];
        return JWT::encode($payload, $secret, 'HS256');
    }

    private function createRefreshToken(int|string $userId, string $role): array
    {
        $secret = $_ENV['JWT_SECRET'] ?? 'guru-dev-jwt-secret-key-for-2026-long';
        $expiry = (int)($_ENV['JWT_REFRESH_EXPIRY'] ?? 604800);
        $now = time();
        $jti = Uuid::uuid4()->toString();
        $payload = [
            'iss' => $_ENV['JWT_ISSUER'] ?? 'guru-to-globe',
            'sub' => $userId,
            'role' => $role,
            'jti' => $jti,
            'iat' => $now,
            'exp' => $now + $expiry,
        ];
        $token = JWT::encode($payload, $secret, 'HS256');

        DB::table('refresh_tokens')->insert([
            'user_id' => $userId,
            'token_jti' => $jti,
            'expires_at' => date('Y-m-d H:i:s', $now + $expiry),
            'revoked' => false,
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);

        return ['token' => $token, 'expires_in' => $expiry];
    }

    private function getUserRole(int|string $userId): string
    {
        $role = DB::table('user_roles')
            ->join('roles', 'user_roles.role_id', '=', 'roles.id')
            ->where('user_roles.user_id', $userId)
            ->value('roles.name');
        return $role ?? 'teacher';
    }

    public function register(Request $request, Response $response): Response
    {
        $body = $request->getParsedBody();
        $email = trim($body['email'] ?? '');
        $password = $body['password'] ?? '';
        $fullName = trim($body['fullName'] ?? '');
        $username = trim($body['username'] ?? '');

        if ($email === '' || $password === '' || $fullName === '') {
            return ResponseHelpers::error($response, 'email, password, and fullName are required');
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return ResponseHelpers::error($response, 'Invalid email format');
        }

        if (strlen($password) < 8) {
            return ResponseHelpers::error($response, 'Password must be at least 8 characters');
        }

        $existing = DB::table('users')->where('email', $email)->exists();
        if ($existing) {
            return ResponseHelpers::error($response, 'Email already registered', 409);
        }

        if ($username === '') {
            $base = preg_replace('/[^a-z0-9]/', '', strtolower(explode('@', $email)[0]));
            $username = $base;
            $suffix = 1;
            while (DB::table('users')->where('username', $username)->exists()) {
                $username = $base . $suffix;
                $suffix++;
            }
        } else {
            if (DB::table('users')->where('username', $username)->exists()) {
                return ResponseHelpers::error($response, 'Username already taken', 409);
            }
        }

        $uuid = Uuid::uuid4()->toString();
        $passwordHash = password_hash($password, PASSWORD_BCRYPT);

        $userId = DB::table('users')->insertGetId([
            'uuid' => $uuid,
            'username' => $username,
            'email' => $email,
            'password' => $passwordHash,
            'full_name' => $fullName,
            'profile_visibility' => 'published',
            'status' => 'active',
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);

        $teacherRoleId = DB::table('roles')->where('name', 'teacher')->value('id');
        if ($teacherRoleId) {
            DB::table('user_roles')->insert([
                'user_id' => $userId,
                'role_id' => $teacherRoleId,
            ]);
        }

        $role = $this->getUserRole($userId);
        $accessToken = $this->createAccessToken($userId, $role);
        $refreshToken = $this->createRefreshToken($userId, $role);

        return ResponseHelpers::success($response, [
            'access_token' => $accessToken,
            'refresh_token' => $refreshToken['token'],
            'expires_in' => (int)($_ENV['JWT_EXPIRY'] ?? 3600),
            'user' => [
                'id' => $userId,
                'email' => $email,
                'full_name' => $fullName,
                'username' => $username,
                'role' => $role,
            ],
        ], 'Registration successful');
    }

    public function login(Request $request, Response $response): Response
    {
        $body = $request->getParsedBody();
        $email = trim($body['email'] ?? '');
        $password = $body['password'] ?? '';

        if ($email === '' || $password === '') {
            return ResponseHelpers::error($response, 'email and password are required');
        }

        $user = DB::table('users')->where('email', $email)->first();
        if (!$user || !password_verify($password, $user->password)) {
            return ResponseHelpers::error($response, 'Invalid email or password', 401);
        }

        if ($user->status === 'suspended') {
            return ResponseHelpers::error($response, 'Account is suspended', 403);
        }

        DB::table('users')->where('id', $user->id)->update([
            'updated_at' => date('Y-m-d H:i:s'),
        ]);

        $role = $this->getUserRole($user->id);
        $accessToken = $this->createAccessToken($user->id, $role);
        $refreshToken = $this->createRefreshToken($user->id, $role);

        return ResponseHelpers::success($response, [
            'access_token' => $accessToken,
            'refresh_token' => $refreshToken['token'],
            'expires_in' => (int)($_ENV['JWT_EXPIRY'] ?? 3600),
            'user' => [
                'id' => $user->id,
                'email' => $user->email,
                'full_name' => $user->full_name,
                'username' => $user->username,
                'role' => $role,
            ],
        ], 'Login successful');
    }

    public function refresh(Request $request, Response $response): Response
    {
        $body = $request->getParsedBody();
        $refreshToken = trim($body['refresh_token'] ?? '');

        if ($refreshToken === '') {
            return ResponseHelpers::error($response, 'refresh_token is required');
        }

        try {
        $secret = $_ENV['JWT_SECRET'] ?? 'guru-dev-jwt-secret-key-for-2026-long';
            $decoded = JWT::decode($refreshToken, new \Firebase\JWT\Key($secret, 'HS256'));

            $stored = DB::table('refresh_tokens')
                ->where('token_jti', $decoded->jti)
                ->where('revoked', 0)
                ->first();

            if (!$stored) {
                return ResponseHelpers::error($response, 'Refresh token has been revoked', 401);
            }

            if (strtotime($stored->expires_at) < time()) {
                return ResponseHelpers::error($response, 'Refresh token has expired', 401);
            }

            $role = $this->getUserRole($decoded->sub);
            $accessToken = $this->createAccessToken($decoded->sub, $role);

            return ResponseHelpers::success($response, [
                'access_token' => $accessToken,
                'expires_in' => (int)($_ENV['JWT_EXPIRY'] ?? 3600),
            ], 'Token refreshed');
        } catch (\Throwable $e) {
            return ResponseHelpers::error($response, 'Invalid refresh token', 401);
        }
    }

    public function logout(Request $request, Response $response): Response
    {
        return ResponseHelpers::success($response, null, 'Logged out successfully');
    }
}
