
<?php

$siteUrl = "https://www.godsfamily.in";
$siteName = "God's Family";
$tagline = "The Universal Family";

$pages = [

    "/" => [
        "title" => "God's Family",
        "description" => "Praying for families around the world, sharing the Gospel, winning souls and spreading God's love through compassion and service.",
        "image" => "/social-preview.png"
    ],

    "/prayer-request" => [
        "title" => "Prayer Request",
        "description" => "Share your prayer request with GOD'S FAMILY INDIA - ONLINE PRAYER TOWER INDIA. Our ministry team will stand with you in prayer.",
        "image" => "/logo.jpg"
    ],

    "/about-us/contact-us" => [
        "title" => "Contact Us",
        "description" => "Contact GOD'S FAMILY INDIA for prayer support, spiritual guidance, counselling and ministry enquiries.",
        "image" => "/logo.jpg"
    ],

];

$path = parse_url($_SERVER["REQUEST_URI"], PHP_URL_PATH);
$path = "/" . trim($path, "/");

if ($path === "/") {
    $path = "/";
}

$page = $pages[$path] ?? [
    "title" => $siteName,
    "description" => "God's Family | The Universal Family. Sharing God's love through prayer and compassionate service.",
    "image" => "/social-preview.png"
];

$title = $page["title"] . " | " . $tagline;

$description = $page["description"];

$image = $siteUrl . $page["image"];

$url = $siteUrl . ($path === "/" ? "/" : $path);

function e($value) {
    return htmlspecialchars($value, ENT_QUOTES, "UTF-8");
}

header("Content-Type: text/html; charset=UTF-8");

?>

<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title><?= e($title) ?></title>

    <meta name="description" content="<?= e($description) ?>">
    <meta name="robots" content="index, follow">

    <link rel="canonical" href="<?= e($url) ?>">

    <!-- Open Graph -->
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="<?= e($siteName) ?>">
    <meta property="og:title" content="<?= e($title) ?>">
    <meta property="og:description" content="<?= e($description) ?>">
    <meta property="og:url" content="<?= e($url) ?>">
    <meta property="og:image" content="<?= e($image) ?>">
    <meta property="og:image:secure_url" content="<?= e($image) ?>">
    <meta property="og:image:alt" content="<?= e($title) ?>">

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?= e($title) ?>">
    <meta name="twitter:description" content="<?= e($description) ?>">
    <meta name="twitter:image" content="<?= e($image) ?>">

</head>
<body>
    <h1><?= e($title) ?></h1>
    <p><?= e($description) ?></p>
    <img src="<?= e($image) ?>" alt="<?= e($title) ?>">
    <a href="<?= e($url) ?>">Visit God's Family</a>
</body>
</html>
