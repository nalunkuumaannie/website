<?php
require __DIR__ . '/config.php';

function respond($status, array $payload)
{
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    header('Cache-Control: no-store');
    echo json_encode($payload);
    exit;
}

function input($key)
{
    $value = isset($_POST[$key]) ? $_POST[$key] : '';
    return is_string($value) ? trim($value) : '';
}

function validLength($value, $minimum, $maximum)
{
    // UTF-8 code-point count using PHP's standard PCRE extension.
    if (strlen($value) > $maximum * 4) {
        return false;
    }
    $length = preg_match_all('/./us', $value, $characters);
    return $length !== false && $length >= $minimum && $length <= $maximum;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['message' => 'Submit an enquiry using the website form.']);
}

$crop = input('crop');
$name = input('name');
$email = input('email');
$message = input('message');

if (!in_array($crop, ['maize', 'soybean', 'canola', 'papaya'], true)) {
    respond(422, ['message' => 'Choose a crop from the catalogue.']);
}
if (!validLength($name, 2, 80)) {
    respond(422, ['message' => 'Enter a name between 2 and 80 characters.']);
}
if (strlen($email) > 150 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['message' => 'Enter a valid email address.']);
}
if (!validLength($message, 10, 1000)) {
    respond(422, ['message' => 'Enter a question between 10 and 1000 characters.']);
}

try {
    $db = database();
    $statement = $db->prepare(
        'INSERT INTO enquiries (crop_id, visitor_name, email, question) VALUES (?, ?, ?, ?)'
    );
    $statement->execute([$crop, $name, $email, $message]);
    respond(201, ['reference' => 'FG-' . $db->lastInsertId()]);
} catch (PDOException $exception) {
    error_log('Fieldguide database: ' . $exception->getMessage());
    respond(503, ['message' => 'The database is unavailable. Start MySQL and confirm that the SQL file was imported.']);
}
