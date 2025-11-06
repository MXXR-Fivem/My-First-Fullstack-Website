<?php

// Cette partie sert à authoriser les requêtes (SINON ERROR CORS)
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
	http_response_code(200);
	exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "DELETE") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit;
}

$host = getenv("DB_HOST") ?: "db";
$user = getenv("DB_USER") ?: "root";
$password = getenv("DB_PASSWORD") ?: "";
$dbname = getenv("DB_NAME") ?: "duocv";

$conn = new mysqli($host, $user, $password, $dbname);

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Connection failed"]);
    exit;
}

if (!isset($_GET["user_id"])) {
    http_response_code(400);
    echo json_encode(["error" => "user_id is required"]);
    exit;
}

$user_id = intval($_GET["user_id"]);

$tables = ['skills', 'projects', 'experiences', 'educations', 'users'];
$success = true;

foreach ($tables as $table) {
	$column = ($table === 'users') ? 'id' : 'user_id';
	$stmt = $conn->prepare("DELETE FROM $table WHERE $column = ?");
	$stmt->bind_param("i", $user_id);
	if (!$stmt->execute()) {
		$success = false;
		break;
	}
	$stmt->close();
}

if ($success) {
    http_response_code(200);
    echo json_encode(["success" => true, "message" => "User deleted"]);
} else {
    http_response_code(500);
    echo json_encode(["error" => "Delete failed"]);
}

$conn->close();

?>