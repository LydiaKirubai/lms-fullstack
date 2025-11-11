<?php
header('Content-Type: application/json');
require 'db.php';
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
if (isset($_GET['id'])) {
$stmt = $pdo->prepare('SELECT * FROM kms_articles WHERE id = ?');
$stmt->execute([$_GET['id']]);
echo json_encode($stmt->fetch());
} else {
$stmt = $pdo->query('SELECT * FROM kms_articles ORDER BY created_at DESC');
echo json_encode($stmt->fetchAll());
}
exit;
}

$input = json_decode(file_get_contents('php://input'), true);
if ($method === 'POST') {
$stmt = $pdo->prepare('INSERT INTO kms_articles (title, body, author_id) VALUES (?,?,?)');
$stmt->execute([$input['title'],$input['body'],$input['author_id'] ?? null]);
echo json_encode(['id' => $pdo->lastInsertId()]);
exit;
}

if ($method === 'PUT') {
parse_str(file_get_contents('php://input'), $put_vars);
$stmt = $pdo->prepare('UPDATE kms_articles SET title = ?, body = ? WHERE id = ?');
$stmt->execute([$put_vars['title'],$put_vars['body'],$put_vars['id']]);
echo json_encode(['ok' => true]);
exit;
}

if ($method === 'DELETE') {
parse_str(file_get_contents('php://input'), $del_vars);
$stmt = $pdo->prepare('DELETE FROM kms_articles WHERE id = ?');
$stmt->execute([$del_vars['id']]);
echo json_encode(['ok' => true]);
exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed']);