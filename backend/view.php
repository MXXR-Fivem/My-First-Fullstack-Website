<?php

// Cette partie sert à authoriser les requêtes (SINON ERROR CORS)
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
	http_response_code(200);
	exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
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

// convertir en int car string a cause du json
$user_id = intval($_GET["user_id"]);

$data = [
    "users" => [],
    "educations" => [],
    "experiences" => [],
    "projects" => [],
    "skills" => []
];

$stmt = $conn->prepare("SELECT * FROM users WHERE id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();
if ($result && $result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $data["users"][] = $row;
    }
}
$stmt->close();

$stmt = $conn->prepare("SELECT * FROM educations WHERE user_id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();
if ($result && $result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $data["educations"][] = $row;
    }
}
$stmt->close();

$stmt = $conn->prepare("SELECT * FROM experiences WHERE user_id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();
if ($result && $result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $data["experiences"][] = $row;
    }
}
$stmt->close();

$stmt = $conn->prepare("SELECT * FROM projects WHERE user_id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();
if ($result && $result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $data["projects"][] = $row;
    }
}
$stmt->close();

$stmt = $conn->prepare("SELECT * FROM skills WHERE user_id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();
if ($result && $result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $data["skills"][] = $row;
    }
}
$stmt->close();

http_response_code(200);
echo json_encode($data);

$conn->close();

?>