<?php

declare(strict_types=1);

namespace App\Modules\Community;

use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;
use Illuminate\Database\Capsule\Manager as DB;
use Ramsey\Uuid\Uuid;

class ForumController
{
    public function list(Request $request, Response $response): Response
    {
        $forums = DB::table('forums')
            ->selectRaw('
                forums.*,
                COALESCE(main_posts.post_count, 0) as post_count,
                u.full_name as created_by_name,
                 u.profile_photo as created_by_photo
            ')
             ->leftJoin(DB::raw('(
                SELECT forum_id, COUNT(*) as post_count
                FROM forum_posts
                WHERE parent_post_id IS NULL
                GROUP BY forum_id
            ) as main_posts'), 'main_posts.forum_id', '=', 'forums.id')
            ->leftJoin('users as u', 'u.id', '=', 'forums.created_by')
            ->orderBy('forums.created_at', 'desc')
            ->get();

        return ResponseHelpers::success($response, $forums);
    }

    public function view(Request $request, Response $response, array $args): Response
    {
        $forumId = $args['id'] ?? null;

        $forum = DB::table('forums')
            ->selectRaw('
                forums.*,
                u.full_name as created_by_name,
                 u.profile_photo as created_by_photo
            ')
            ->leftJoin('users as u', 'u.id', '=', 'forums.created_by')
            ->where('forums.id', $forumId)
            ->first();

        if (!$forum) {
            return ResponseHelpers::error($response, 'Forum not found', 404);
        }

        $mainPosts = DB::table('forum_posts')
            ->selectRaw('
                forum_posts.*,
                u.full_name as author_name,
                u.profile_photo as author_photo
            ')
            ->leftJoin('users as u', 'u.id', '=', 'forum_posts.author_id')
            ->where('forum_posts.forum_id', $forumId)
            ->whereNull('forum_posts.parent_post_id')
            ->orderBy('forum_posts.created_at', 'desc')
            ->get()
            ->toArray();

        $posts = [];

        foreach ($mainPosts as $post) {
            $post = (array) $post;

            $replies = DB::table('forum_posts')
                ->selectRaw('
                    forum_posts.*,
                    u.full_name as author_name,
                    u.profile_photo as author_photo
                ')
                ->leftJoin('users as u', 'u.id', '=', 'forum_posts.author_id')
                ->where('forum_posts.parent_post_id', $post['id'])
                ->orderBy('forum_posts.created_at', 'asc')
                ->get()
                ->toArray();

            $post['replies'] = array_map(function ($reply) {
                $reply = (array) $reply;
                $reply['likes_count'] = DB::table('forum_likes')
                    ->where('post_id', $reply['id'])
                    ->count();
                return $reply;
            }, $replies);

            $post['likes_count'] = DB::table('forum_likes')
                ->where('post_id', $post['id'])
                ->count();

            $posts[] = $post;
        }

        $forum = (array) $forum;
        $forum['posts'] = $posts;

        return ResponseHelpers::success($response, $forum);
    }

    public function create(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');
        $body = $request->getParsedBody();

        $title = trim($body['title'] ?? '');
        $type = trim($body['type'] ?? 'discussion');
        $content = trim($body['body'] ?? '');

        if ($title === '' || $content === '') {
            return ResponseHelpers::error($response, 'Title and body are required');
        }

        $validTypes = ['discussion', 'qa'];
        if (!in_array($type, $validTypes)) {
            return ResponseHelpers::error($response, 'Invalid forum type. Must be discussion or qa');
        }

        $now = date('Y-m-d H:i:s');

        $forumId = DB::transaction(function () use ($title, $type, $content, $userId, $now) {
            $fid = DB::table('forums')->insertGetId([
                'title' => $title,
                'type' => $type,
                'body' => $content,
                'created_by' => $userId,
                'post_count' => 1,
                'last_activity' => $now,
                'created_at' => $now,
            ]);

            DB::table('forum_posts')->insert([
                'forum_id' => $fid,
                'author_id' => $userId,
                'body' => $content,
                'likes_count' => 0,
                'reply_count' => 0,
                'created_at' => $now,
                'updated_at' => $now,
            ]);

            return $fid;
        });

        $forum = DB::table('forums')->where('id', $forumId)->first();

        return ResponseHelpers::success($response, $forum, 'Forum created successfully');
    }

    public function createPost(Request $request, Response $response, array $args): Response
    {
        $userId = $request->getAttribute('userId');
        $forumId = $args['id'] ?? null;
        $body = $request->getParsedBody();

        $content = trim($body['body'] ?? '');
        $parentPostId = $body['parentPostId'] ?? null;

        if ($content === '') {
            return ResponseHelpers::error($response, 'Post body is required');
        }

        $forum = DB::table('forums')->where('id', $forumId)->first();
        if (!$forum) {
            return ResponseHelpers::error($response, 'Forum not found', 404);
        }

        if ($parentPostId) {
            $parent = DB::table('forum_posts')
                ->where('id', $parentPostId)
                ->where('forum_id', $forumId)
                ->first();

            if (!$parent) {
                return ResponseHelpers::error($response, 'Parent post not found', 404);
            }
        }

        $now = date('Y-m-d H:i:s');

        $postId = DB::transaction(function () use ($forumId, $userId, $content, $parentPostId, $now) {
            $pid = DB::table('forum_posts')->insertGetId([
                'forum_id' => $forumId,
                'author_id' => $userId,
                'body' => $content,
                'parent_post_id' => $parentPostId,
                'created_at' => $now,
                'updated_at' => $now,
            ]);

            DB::table('forums')
                ->where('id', $forumId)
                ->increment('post_count');

            DB::table('forums')
                ->where('id', $forumId)
                ->update(['last_activity' => $now]);

            if ($parentPostId) {
                DB::table('forum_posts')
                    ->where('id', $parentPostId)
                    ->increment('reply_count');
            }

            return $pid;
        });

        $post = DB::table('forum_posts')
            ->selectRaw('
                forum_posts.*,
                u.full_name as author_name,
                u.profile_photo as author_photo
            ')
            ->leftJoin('users as u', 'u.id', '=', 'forum_posts.author_id')
            ->where('forum_posts.id', $postId)
            ->first();

        return ResponseHelpers::success($response, $post, 'Post created successfully');
    }

    public function toggleLike(Request $request, Response $response, array $args): Response
    {
        $userId = $request->getAttribute('userId');
        $postId = $args['postId'] ?? null;

        $post = DB::table('forum_posts')->where('id', $postId)->first();
        if (!$post) {
            return ResponseHelpers::error($response, 'Post not found', 404);
        }

        $existing = DB::table('forum_likes')
            ->where('post_id', $postId)
            ->where('user_id', $userId)
            ->first();

        if ($existing) {
            DB::table('forum_likes')
                ->where('post_id', $postId)
                ->where('user_id', $userId)
                ->delete();

            DB::table('forum_posts')
                ->where('id', $postId)
                ->decrement('likes_count');

            return ResponseHelpers::success($response, ['liked' => false], 'Like removed');
        }

        DB::table('forum_likes')->insert([
            'post_id' => $postId,
            'user_id' => $userId,
        ]);

        DB::table('forum_posts')
            ->where('id', $postId)
            ->increment('likes_count');

        return ResponseHelpers::success($response, ['liked' => true], 'Post liked');
    }
}
