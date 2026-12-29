<!doctype html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    {{-- ReactからLaravelのAPIへPOST/PATCHするためにCSRFトークンを渡す --}}
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <meta
        name="description"
        content="技術記事を判断し、次に使える知識として蓄積するパーソナルナレッジワークスペース。"
    >
    <title>CuraStack | 情報を、判断に変える。</title>
    <link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}">
    <link rel="apple-touch-icon" href="{{ asset('apple-touch-icon.png') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;600;700&display=swap" rel="stylesheet">

    @viteReactRefresh
    @vite([
        'resources/css/app.css',
        'resources/js/react/main.tsx'
    ])
</head>
<body>
    {{-- React RouterがLandingと認証後入口を切り替えられるよう、初期認証状態を渡す --}}
    <div id="app" data-authenticated="{{ auth()->check() ? 'true' : 'false' }}"></div>
</body>
</html>
