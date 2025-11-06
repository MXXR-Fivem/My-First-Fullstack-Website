<?php

// Cette partie sert à authoriser les requêtes (SINON ERROR CORS)
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
	http_response_code(200);
	exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
	http_response_code(405);
	echo json_encode(["error" => "Method not allowed"]);
	exit;
}

$user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : 0;
if ($user_id <= 0) {
	http_response_code(400);
	echo json_encode(["error" => "Missing user_id"]);
	exit;
}

$host = getenv('DB_HOST') ?: 'db';
$user = getenv("DB_USER") ?: 'root';
$password = getenv("DB_PASSWORD") ?: '';
$dbname = getenv("DB_NAME") ?: 'duocv';

$conn = new mysqli($host, $user, $password, $dbname);

if ($conn->connect_error) {
	http_response_code(500);
	echo json_encode(["error" => "Connection failed"]);
	exit;
}

// "php://input" pour get le body de la requete
$input = json_decode(file_get_contents("php://input"), true); 
if (!$input || !isset($input['user'])) {
	http_response_code(400);
	echo json_encode(["error" => "Invalid data"]);
	exit;
}

$u = $input['user'];

$lastname = $u['lastname'] ?? '';
$firstname = $u['firstname'] ?? '';
$email = $u['email'] ?? '';
$phone = $u['phone'] ?? '';
$picture = $u['picture'] ?? '';
$title = $u['title'] ?? '';
$description = $u['description'] ?? '';
$location = $u['location'] ?? '';
$emailToken = $u['emailToken'] ?? '';
$socialFirstLink = $u['socialFirstLink'] ?? '';
$socialSecondLink = $u['socialSecondLink'] ?? '';
$aboutMeDesc = $u['aboutMeDesc'] ?? '';
$majorProjects = $u['majorProjects'] ?? '';
$yearsExperience = $u['yearsExperience'] ?? '';
$customerSatisfaction = $u['customerSatisfaction'] ?? '';
$canOfRedbull = $u['canOfRedbull'] ?? '';
$boxColor1 = $u['boxColor1'] ?? '';
$boxColor2 = $u['boxColor2'] ?? '';
$boxColor3 = $u['boxColor3'] ?? '';
$boxColor4 = $u['boxColor4'] ?? '';
$navBarColor = $u['navBarColor'] ?? '';

$sqlUpdateUser = "UPDATE users SET lastname=?, firstname=?, email=?, phone=?, picture=?, title=?, description=?, location=?, emailToken=?, socialFirstLink=?, socialSecondLink=?, aboutMeDesc=?, majorProjects=?, yearsExperience=?, customerSatisfaction=?, canOfRedbull=?, boxColor1=?, boxColor2=?, boxColor3=?, boxColor4=?, navBarColor=? WHERE id=?";

$stmt = $conn->prepare($sqlUpdateUser);
if (!$stmt) {
	http_response_code(500);
	echo json_encode(["error" => "Prepare failed: " . $conn->error]);
	exit;
}

$stmt->bind_param("sssssssssssssssssssssi", 
	$lastname,
	$firstname,
	$email,
	$phone,
	$picture,
	$title,
	$description,
	$location,
	$emailToken,
	$socialFirstLink,
	$socialSecondLink,
	$aboutMeDesc,
	$majorProjects,
	$yearsExperience,
	$customerSatisfaction,
	$canOfRedbull,
	$boxColor1,
	$boxColor2,
	$boxColor3,
	$boxColor4,
	$navBarColor,
	$user_id
);

if (!$stmt->execute()) {
	http_response_code(500);
	echo json_encode(["error" => "User update failed: " . $stmt->error]);
	exit;
}

$stmt->close();

// Supprimer les anciennes données avec des requêtes préparées
$stmtDel = $conn->prepare("DELETE FROM educations WHERE user_id = ?");
$stmtDel->bind_param("i", $user_id);
$stmtDel->execute();
$stmtDel->close();

$stmtDel = $conn->prepare("DELETE FROM experiences WHERE user_id = ?");
$stmtDel->bind_param("i", $user_id);
$stmtDel->execute();
$stmtDel->close();

$stmtDel = $conn->prepare("DELETE FROM projects WHERE user_id = ?");
$stmtDel->bind_param("i", $user_id);
$stmtDel->execute();
$stmtDel->close();

$stmtDel = $conn->prepare("DELETE FROM skills WHERE user_id = ?");
$stmtDel->bind_param("i", $user_id);
$stmtDel->execute();
$stmtDel->close();

if (!empty($input['educations']) && is_array($input['educations'])) {
	$stmtEd = $conn->prepare("INSERT INTO educations (user_id, name, description, color, startdate, enddate) VALUES (?, ?, ?, ?, ?, ?)");
	foreach ($input['educations'] as $ed) {
		$edName = $ed['name'] ?? '';
		$edDescription = $ed['description'] ?? '';
		$edColor = $ed['color'] ?? '';
		$edStartdate = $ed['startdate'] ?? '';
		$edEnddate = $ed['enddate'] ?? '';
		$stmtEd->bind_param("isssss", $user_id, $edName, $edDescription, $edColor, $edStartdate, $edEnddate);
		$stmtEd->execute();
	}
	$stmtEd->close();
}

if (!empty($input['experiences']) && is_array($input['experiences'])) {
	$stmtEx = $conn->prepare("INSERT INTO experiences (user_id, name, description, color, startdate, enddate) VALUES (?, ?, ?, ?, ?, ?)");
	foreach ($input['experiences'] as $ex) {
		$exName = $ex['name'] ?? '';
		$exDescription = $ex['description'] ?? '';
		$exColor = $ex['color'] ?? '';
		$exStartdate = $ex['startdate'] ?? '';
		$exEnddate = $ex['enddate'] ?? '';
		$stmtEx->bind_param("isssss", $user_id, $exName, $exDescription, $exColor, $exStartdate, $exEnddate);
		$stmtEx->execute();
	}
	$stmtEx->close();
}

if (!empty($input['projects']) && is_array($input['projects'])) {
	$stmtPr = $conn->prepare("INSERT INTO projects (user_id, title, description, icon, color, link, startdate, enddate) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
	foreach ($input['projects'] as $p) {
		$icon = intval($p['icon'] ?? 1);
		$pTitle = $p['title'] ?? '';
		$pDescription = $p['description'] ?? '';
		$pColor = $p['color'] ?? '';
		$pLink = $p['link'] ?? '';
		$pStartdate = $p['startdate'] ?? '';
		$pEnddate = $p['enddate'] ?? '';
		$stmtPr->bind_param("ississss", $user_id, $pTitle, $pDescription, $icon, $pColor, $pLink, $pStartdate, $pEnddate);
		$stmtPr->execute();
	}
	$stmtPr->close();
}

if (!empty($input['skills']) && is_array($input['skills'])) {
	$stmtSk = $conn->prepare("INSERT INTO skills (user_id, name, category, level) VALUES (?, ?, ?, ?)");
	foreach ($input['skills'] as $s) {
		$level = intval($s['level'] ?? 0);
		$sName = $s['name'] ?? '';
		$sCategory = $s['category'] ?? '';
		$stmtSk->bind_param("issi", $user_id, $sName, $sCategory, $level);
		$stmtSk->execute();
	}
	$stmtSk->close();
}

http_response_code(200);
echo json_encode(["success" => true, "user_id" => $user_id]);
$conn->close();

?>