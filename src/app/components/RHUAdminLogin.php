<?php
if (session_status() === PHP_SESSION_NONE) session_start();
require_once __DIR__ . '/portal.php';
$base = $base ?? '/CAPSTONERHU';
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    if (!$email || !$password) $error = 'Email and password are required.';
    elseif (empty($pdo)) $error = 'The database is unavailable. Please try again later.';
    else try {
        $statement = $pdo->prepare('SELECT u.id, u.email, u.password_hash, u.first_name, u.last_name, r.name AS role_name FROM users u INNER JOIN roles r ON r.id = u.role_id WHERE u.email = :email AND u.is_active = 1 AND UPPER(r.name) IN ("ADMIN", "RHU_ADMIN", "SUPER_ADMIN") LIMIT 1');
        $statement->execute(['email' => $email]);
        $admin = $statement->fetch();
        if (!$admin || !password_verify($password, $admin['password_hash'])) $error = 'Invalid administrator credentials.';
        else {
            $_SESSION['rhu_admin_authenticated'] = true;
            $_SESSION['rhu_admin'] = ['id' => (int)$admin['id'], 'email' => $admin['email'], 'name' => trim($admin['first_name'] . ' ' . $admin['last_name']), 'role' => $admin['role_name']];
            portalAudit($pdo, (int)$admin['id'], 'RHU administrator login', 'users', (int)$admin['id']);
            header('Location: ' . $base . '/rhu/admin/dashboard'); exit;
        }
    } catch (PDOException $exception) { error_log('RHU admin login: ' . $exception->getMessage()); $error = 'Unable to sign in right now. Please try again later.'; }
}
?>
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>RHU Administrator Login</title><script src="https://cdn.tailwindcss.com"></script></head>
<body class="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 px-4 py-8 text-white"><main class="w-full max-w-md"><header class="mb-8 text-center"><a href="<?= htmlspecialchars($base, ENT_QUOTES, 'UTF-8') ?>/" class="inline-flex items-center gap-2"><span class="text-4xl text-red-500">♥</span><span class="text-3xl font-bold">RedPulse RHU</span></a><p class="mt-5 inline-block rounded-full border border-purple-700 bg-purple-900/60 px-4 py-1.5 text-sm font-bold text-purple-200">♢ MHO / Administrator Access</p><h1 class="mt-3 text-2xl font-bold">Municipal Health Officer</h1><p class="text-sm text-white/70">&amp; RHU System Administrator</p></header><section class="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"><?php if ($error): ?><div class="mb-5 rounded-lg border border-red-400/40 bg-red-900/30 p-3 text-sm text-red-100"><?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?></div><?php endif; ?><form method="post" class="space-y-5"><label class="block text-sm font-semibold text-slate-300">Admin Email<input required name="email" type="email" value="<?= htmlspecialchars($_POST['email'] ?? '', ENT_QUOTES, 'UTF-8') ?>" class="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white" placeholder="admin@nasugbu.rhu.gov.ph"></label><label class="block text-sm font-semibold text-slate-300">Password<input required name="password" type="password" class="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white" placeholder="Enter your password"></label><button class="w-full rounded-lg bg-gradient-to-r from-purple-600 to-purple-700 py-3 font-semibold">Sign In to Admin Panel</button></form><aside class="mt-5 flex gap-2 rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-3 text-xs text-yellow-300"><span>⚠</span>Admin access is restricted to authorized DOH/LGU personnel. All sessions are logged.</aside></section><footer class="mt-6 text-center text-sm text-slate-500"><a href="<?= htmlspecialchars($base, ENT_QUOTES, 'UTF-8') ?>/rhu/login">RHU Staff Login</a> <span class="mx-2 text-slate-700">|</span><a href="<?= htmlspecialchars($base, ENT_QUOTES, 'UTF-8') ?>/bhw/login">BHW Login</a> <span class="mx-2 text-slate-700">|</span><a href="<?= htmlspecialchars($base, ENT_QUOTES, 'UTF-8') ?>/resident/login">Resident Portal</a></footer></main></body></html>
