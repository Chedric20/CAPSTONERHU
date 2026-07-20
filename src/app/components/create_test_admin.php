<?php
@include_once __DIR__ . '/db.php';
header('Content-Type: text/plain; charset=utf-8');
if (!isset($pdo) || !$pdo) {
    echo "DB unavailable\n";
    exit;
}
try {
    $email = 'admin.test@example.local';
    $password = 'AdminPass123!';

    $roleId = $pdo->query("SELECT id FROM roles WHERE name = 'admin' LIMIT 1")->fetchColumn();
    if (!$roleId) {
        $ins = $pdo->prepare('INSERT INTO roles (name, description) VALUES (:name, :desc)');
        $ins->execute(['name' => 'admin', 'desc' => 'Administrator role']);
        $roleId = (int)$pdo->lastInsertId();
        echo "Created role admin id={$roleId}\n";
    } else {
        echo "Found role admin id={$roleId}\n";
    }

    // check existing user
    $stmt = $pdo->prepare('SELECT id FROM users WHERE email = :email LIMIT 1');
    $stmt->execute(['email' => $email]);
    $u = $stmt->fetchColumn();
    if ($u) {
        echo "Admin user already exists id={$u}\n";
        exit;
    }

    $username = preg_replace('/[^a-z0-9._-]/i', '_', strtolower($email));
    $password_hash = password_hash($password, PASSWORD_DEFAULT);
    $ins = $pdo->prepare('INSERT INTO users (username, email, password_hash, first_name, last_name, role_id, is_active, created_at) VALUES (:username, :email, :password_hash, :first_name, :last_name, :role_id, 1, NOW())');
    $ins->execute(['username' => $username, 'email' => $email, 'password_hash' => $password_hash, 'first_name' => 'Admin', 'last_name' => 'Test', 'role_id' => $roleId]);
    $uid = (int)$pdo->lastInsertId();
    echo "Created admin user id={$uid}, email={$email}, password={$password}\n";
} catch (PDOException $e) {
    echo 'Error: ' . $e->getMessage() . "\n";
}
