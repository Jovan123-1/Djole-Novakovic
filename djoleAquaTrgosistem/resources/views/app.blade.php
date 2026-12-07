<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title inertia>{{ config('app.name', 'Aqua Trgosistem') }}</title>

    <!-- Ikonica sajta (favicon) -->
    <link rel="icon" type="image/svg+xml" href="/images/logo vektor.svg">
    <!-- Ili ako koristiš .png / .ico: -->
    <!-- <link rel="icon" type="image/png" href="/images/favicon.png"> -->

    @routes
    @viteReactRefresh
    @vite(['resources/js/app.tsx', "resources/js/Pages/{$page['component']}.tsx"])
    @inertiaHead
</head>

<body class="font-sans antialiased">
    @inertia
</body>

</html>