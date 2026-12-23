
<?php

$siteName = "God's Family";
$siteTagline = "The Universal Family";
$siteUrl = "https://www.godsfamily.in";

$logoUrl = $siteUrl . "/logo.png";
$defaultTitle = "God's Family | The Universal Family";

$defaultDescription =
    "Sharing God's love, care, compassion and salvation with people and families around the world through prayer, Gospel outreach and compassionate service.";

$defaultImage = $siteUrl . "/social-preview.png";

// Get requested website path
$requestUri = $_SERVER['REQUEST_URI'] ?? '/';
$path = parse_url($requestUri, PHP_URL_PATH) ?: '/';
$path = '/' . trim($path, '/');

if ($path === '/') {
    $path = '/';
}

// Page-specific SEO information
$pages = [

    '/' => [
        'title' => $defaultTitle,
        'description' => $defaultDescription,
    ],

    '/about-us' => [
        'title' => 'About Us | The Universal Family',
        'description' =>
            "Discover God's Family, our vision, mission and commitment to sharing God's love, care and compassion.",
    ],

    '/prayer-request' => [
        'title' => 'Prayer Request | The Universal Family',
        'description' =>
            "Share your prayer requests with God's Family. We are here to pray with you and your family.",
    ],

    '/contact' => [
        'title' => 'Contact Us | The Universal Family',
        'description' =>
            "Connect with God's Family for prayer support, ministry information and enquiries.",
    ],

    '/evangelism' => [
        'title' => 'Evangelism Ministry | The Universal Family',
        'description' =>
            "Sharing the Gospel of Jesus Christ and spreading God's love and salvation.",
    ],

    '/compassion-ministries' => [
        'title' => 'Compassion Ministries | The Universal Family',
        'description' =>
            "Serving people with love, care and compassion through our ministry initiatives.",
    ],

    '/donations' => [
        'title' => 'Donations | The Universal Family',
        'description' =>
            "Support God's Family ministry and help us continue serving people and sharing God's love.",
    ],

    '/multiple-ministries' => [
        'title' => 'Our Ministries | The Universal Family',
        'description' =>
            "Explore the ministries of God's Family, united in prayer, service, evangelism and compassion.",
    ],

];

// Select page information
$page = $pages[$path] ?? [
    'title' => $defaultTitle,
    'description' => $defaultDescription,
];

$pageTitle = $page['title'];
$pageDescription = $page['description'];

// Generate canonical URL
$canonicalUrl = $siteUrl . ($path === '/' ? '/' : $path);

// Escape values for safe HTML output
function escapeMeta($value)
{
    return htmlspecialchars(
        $value,
        ENT_QUOTES | ENT_SUBSTITUTE,
        'UTF-8'
    );
}

?>

<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <meta name="theme-color" content="#6e1f61">

    <title><?php echo escapeMeta($pageTitle); ?></title>

    <!-- Primary SEO -->

    <meta
        name="description"
        content="<?php echo escapeMeta($pageDescription); ?>"
    >

    <meta name="author" content="<?php echo escapeMeta($siteName); ?>">

    <meta name="robots" content="index, follow">

    <link rel="canonical" href="<?php echo escapeMeta($canonicalUrl); ?>">

    <!-- Favicon -->

    <link rel="icon" href="<?php echo escapeMeta($logoUrl); ?>">

    <!-- Open Graph / Facebook / WhatsApp -->

    <meta property="og:type" content="website">

    <meta property="og:site_name" content="<?php echo escapeMeta($siteName); ?>">

    <meta property="og:title" content="<?php echo escapeMeta($pageTitle); ?>">

    <meta
        property="og:description"
        content="<?php echo escapeMeta($pageDescription); ?>"
    >

    <meta property="og:url" content="<?php echo escapeMeta($canonicalUrl); ?>">

    <meta property="og:image" content="<?php echo escapeMeta($defaultImage); ?>">

    <meta property="og:image:secure_url" content="<?php echo escapeMeta($defaultImage); ?>">

    <meta property="og:image:type" content="image/png">

    <meta property="og:image:width" content="1200">

    <meta property="og:image:height" content="630">

    <meta
        property="og:image:alt"
        content="God's Family | The Universal Family"
    >

    <meta property="og:locale" content="en_IN">

    <!-- Twitter / X -->

    <meta name="twitter:card" content="summary_large_image">

    <meta name="twitter:title" content="<?php echo escapeMeta($pageTitle); ?>">

    <meta
        name="twitter:description"
        content="<?php echo escapeMeta($pageDescription); ?>"
    >

    <meta name="twitter:image" content="<?php echo escapeMeta($defaultImage); ?>">

    <meta name="twitter:image:alt" content="God's Family | The Universal Family">

    <!-- Page Styling -->

    <style>

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 25px;
            background: #f7f3f7;
            font-family: Arial, sans-serif;
            color: #281d29;
        }

        .preview-card {
            width: 100%;
            max-width: 650px;
            padding: 45px 30px;
            text-align: center;
            background: #ffffff;
            border-radius: 18px;
            box-shadow: 0 12px 35px rgba(61, 23, 56, 0.12);
        }

        .logo-link {
            display: inline-block;
            margin-bottom: 22px;
        }

        .preview-logo {
            width: 130px;
            height: 130px;
            object-fit: contain;
        }

        .preview-title {
            color: #6e1f61;
            font-size: 30px;
            margin-bottom: 12px;
        }

        .preview-tagline {
            color: #d4a64a;
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 18px;
        }

        .preview-description {
            color: #665568;
            font-size: 15px;
            line-height: 1.8;
            margin-bottom: 25px;
        }

        .website-link {
            display: inline-block;
            padding: 13px 28px;
            background: #6e1f61;
            color: #ffffff;
            text-decoration: none;
            border-radius: 6px;
            font-weight: 600;
            transition: 0.3s ease;
        }

        .website-link:hover {
            background: #3d1738;
        }

        .preview-footer {
            margin-top: 25px;
            color: #665568;
            font-size: 13px;
        }

        @media (max-width: 480px) {

            .preview-card {
                padding: 35px 20px;
            }

            .preview-title {
                font-size: 24px;
            }

        }

    </style>

</head>

<body>

    <main class="preview-card">

        <!-- Clickable Logo -->

        <a
            href="<?php echo escapeMeta($siteUrl); ?>"
            class="logo-link"
            aria-label="Visit God's Family website"
        >

            <img
                src="<?php echo escapeMeta($logoUrl); ?>"
                alt="God's Family Logo"
                class="preview-logo"
            >

        </a>

        <h1 class="preview-title">
            God's Family
        </h1>

        <h2 class="preview-tagline">
            The Universal Family
        </h2>

        <p class="preview-description">
            <?php echo escapeMeta($defaultDescription); ?>
        </p>

        <!-- Website Link -->

        <a
            href="<?php echo escapeMeta($siteUrl); ?>"
            class="website-link"
        >
            Visit Our Website
        </a>

        <div class="preview-footer">
            Sharing God's Love, Care, Compassion and Salvation
        </div>

    </main>

</body>

</html>
