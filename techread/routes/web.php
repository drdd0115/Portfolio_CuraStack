<?php

use App\Http\Controllers\Api\ArticleController;
use App\Http\Controllers\Api\ArticleFetchController;
use App\Http\Controllers\Api\AuthenticatedUserController;
use App\Http\Controllers\Api\AuthenticatedUserDeletionController;
use App\Http\Controllers\Api\CategoryController;
use Illuminate\Support\Facades\Route;

// Landingは未認証でも表示できるよう、認証Groupの外でReact共通Viewを返す
Route::view('/', 'app')->name('home');

Route::middleware(['auth'])->group(function () {
    // 認証後の主要画面はReact側のRoutingで切り替える
    Route::view('/articles', 'app')->name('articles.index');
    Route::view('/articles/{article}', 'app')->name('article.show');

    // 後続工程で本実装する画面も、認証付きPreview Routeとして表示する
    Route::view('/bookmarks', 'app')->name('bookmarks.index');
    Route::view('/history', 'app')->name('history.index');
});

Route::middleware(['auth'])->prefix('api')->group(function () {
    Route::get('/user', AuthenticatedUserController::class)
        ->name('api.user.show');

    Route::delete('/user', AuthenticatedUserDeletionController::class)
        ->middleware('throttle:account-deletion')
        ->name('api.user.destroy');

    Route::get('/articles', [ArticleController::class, 'index'])
        ->name('api.articles.index');

    Route::get('/articles/{article}', [ArticleController::class, 'show'])
        ->name('api.articles.show');

    Route::get('/categories', [CategoryController::class, 'index'])
        ->name('api.categories.index');

    Route::patch('/articles/{article}/user-state', [ArticleController::class, 'updateUserState'])
        ->name('api.articles.user-state.update');

    Route::post('/article-fetch-runs', [ArticleFetchController::class, 'store'])
        ->middleware('throttle:article-fetch')
        ->name('api.article-fetch-runs.store');

    Route::get('/article-fetch-runs/active', [ArticleFetchController::class, 'active'])
        ->middleware('throttle:article-fetch-status')
        ->name('api.article-fetch-runs.active');

    Route::get('/article-fetch-runs/{articleFetchRun}', [ArticleFetchController::class, 'show'])
        ->middleware('throttle:article-fetch-status')
        ->name('api.article-fetch-runs.show');
});

require __DIR__.'/settings.php';
