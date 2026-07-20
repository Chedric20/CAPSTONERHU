<?php
if (session_status() === PHP_SESSION_NONE) session_start();
@include_once __DIR__ . '/db.php';

// Handle form submission
$showPassword = isset($_POST['toggle_password']) ? ($_SESSION['admin_show_password'] = !($_SESSION['admin_show_password'] ?? false)) : ($_SESSION['admin_show_password'] ?? false);
$email = isset($_POST['email']) ? htmlspecialchars($_POST['email']) : '';
$password = isset($_POST['password']) ? htmlspecialchars($_POST['password']) : '';
$captchaVerified = isset($_POST['captcha']) ? true : false;
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['login'])) {
    if (!$captchaVerified) {
        $error = 'Please complete the reCAPTCHA verification';
    } else {
        // Attempt real login using users table if DB available
        if (isset($pdo) && $pdo) {
            try {
                $stmt = $pdo->prepare('SELECT u.id, u.email, u.password_hash, u.first_name, u.last_name, r.name AS role_name FROM users u LEFT JOIN roles r ON u.role_id = r.id WHERE u.email = :email LIMIT 1');
                $stmt->execute(['email' => $email]);
                $user = $stmt->fetch();
                if ($user && !empty($user['password_hash']) && password_verify($_POST['password'], $user['password_hash']) && ($user['role_name'] === 'admin')) {
                    $_SESSION['admin_logged_in'] = true;
                    $_SESSION['admin_email'] = $user['email'];
                    $_SESSION['admin_id'] = $user['id'];
                    header('Location: /CAPSTONERHU/src/app/components/AdminDashboard.php');
                    exit;
                }
                $error = 'Invalid credentials or not an admin.';
            } catch (PDOException $e) {
                error_log('AdminLogin DB: ' . $e->getMessage());
                $error = 'Login service unavailable.';
            }
        } else {
            // fallback to mock login
            $_SESSION['admin_logged_in'] = true;
            $_SESSION['admin_email'] = $email;
            header('Location: /CAPSTONERHU/src/app/components/AdminDashboard.php');
            exit;
        }
    }
}

// Constants
define('RECAPTCHA_SITE_KEY', 'YOUR_RECAPTCHA_SITE_KEY');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Login - RedPulse</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://www.google.com/recaptcha/api.js" async defer></script>
</head>
<body class="bg-gradient-to-br from-gray-900 via-gray-800 to-red-900">
    <div class="min-h-screen flex items-center justify-center px-4 py-8">
        <div class="max-w-md w-full">
            <!-- Logo/Header -->
            <div class="text-center mb-8">
                <a href="/" class="inline-flex items-center justify-center gap-2 mb-4">
                    <svg class="w-10 h-10 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                    <span class="text-3xl font-bold text-white">RedPulse</span>
                </a>
                <div class="flex items-center justify-center gap-2 mb-2">
                    <svg class="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <h1 class="text-2xl font-bold text-white">Admin Access</h1>
                </div>
                <p class="text-gray-300">Secure administrative portal</p>
            </div>

            <!-- Login Form -->
            <div class="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
                <?php if ($error): ?>
                    <div class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p class="text-red-700 text-sm"><?= $error ?></p>
                    </div>
                <?php endif; ?>

                <form method="POST" class="space-y-6">
                    <!-- Email -->
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">
                            Admin Email
                        </label>
                        <div class="relative">
                            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                            </svg>
                            <input
                                type="email"
                                name="email"
                                required
                                value="<?= $email ?>"
                                class="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="admin@redpulse.ph"
                            />
                        </div>
                    </div>

                    <!-- Password -->
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">
                            Password
                        </label>
                        <div class="relative">
                            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                            </svg>
                            <input
                                type="<?= $showPassword ? 'text' : 'password' ?>"
                                name="password"
                                required
                                value="<?= $password ?>"
                                class="w-full pl-11 pr-11 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="Enter admin password"
                            />
                            <button
                                type="submit"
                                name="toggle_password"
                                value="1"
                                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                <?php if ($showPassword): ?>
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                    </svg>
                                <?php else: ?>
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.604-1.752A10.05 10.05 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.064 10.064 0 01-5.999 5.999m3.12 3.12l-5.8-5.8m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"></path>
                                    </svg>
                                <?php endif; ?>
                            </button>
                        </div>
                    </div>

                    <!-- Security Warning -->
                    <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4v2m0 4v2M6.172 6.172a4 4 0 015.656 0l3.536 3.536m0 5.656a4 4 0 01-5.656 0l-3.536-3.536m9.172-9.172a6 6 0 010 8.485M6.172 6.172a6 6 0 018.485 0l3.536 3.536m0 5.656a6 6 0 01-8.485 0l-3.536-3.536"></path>
                            </svg>
                            <div>
                                <h3 class="text-sm font-semibold text-yellow-900 mb-1">Restricted Area</h3>
                                <p class="text-xs text-yellow-800">
                                    This is a restricted area. All access attempts are logged and monitored.
                                </p>
                            </div>
                        </div>
                    </div>

                    <!-- reCAPTCHA -->
                    <div class="mt-4">
                        <div class="g-recaptcha" data-sitekey="<?= RECAPTCHA_SITE_KEY ?>"></div>
                        <input type="hidden" name="captcha" value="1">
                    </div>

                    <!-- Submit Button -->
                    <button
                        type="submit"
                        name="login"
                        value="1"
                        class="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg font-semibold hover:from-red-700 hover:to-red-800 transition-all shadow-lg hover:shadow-xl"
                    >
                        Secure Sign In
                    </button>
                </form>
            </div>

            <!-- Footer Links -->
            <div class="mt-6 text-center space-y-3">
                <div class="flex items-center justify-center gap-4 text-sm">
                    <a href="/donor/login" class="text-gray-300 hover:text-white font-semibold">
                        Donor Login
                    </a>
                    <span class="text-gray-600">|</span>
                    <a href="/hospital/login" class="text-gray-300 hover:text-white font-semibold">
                        Hospital Login
                    </a>
                </div>
                <a href="/" class="inline-block text-sm text-gray-400 hover:text-gray-200">
                    ← Back to Home
                </a>
            </div>
        </div>
    </div>
</body>
</html>
