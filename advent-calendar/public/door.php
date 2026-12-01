<?php

require __DIR__ . '/calendar.php';

function respond($data, $status = 200)
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

$day = filter_var($_GET['day'] ?? '', FILTER_VALIDATE_INT);
if ($day === false || $day < 1 || $day > 24) {
    respond(['message' => 'Wähle eine Tür von 1 bis 24.'], 400);
}

if ($day > $releasedThrough) {
    respond(['message' => "Tür $day öffnet am $day. Dezember."], 403);
}

$method = $_SERVER['REQUEST_METHOD'];
$doorStates = availableDoorStates($releasedThrough, $opened, $solved);
if (!isset($doorStates[$day])) {
    $next = count($doorStates);
    respond(['message' => "Löse zuerst das Rätsel hinter Tür $next."], 403);
}
if ($method === 'POST' && !isset($opened[$day])) {
    respond(['message' => "Öffne zuerst Tür $day."], 403);
}

$riddles = json_decode(file_get_contents(__DIR__ . '/riddles.json'), true);
$riddle = $riddles[$day - 1];

if ($method === 'POST') {
    $answer = $_POST['answer'] ?? '';
    // Vergleicht die ganze Antwort, ohne Groß- und Kleinschreibung zu beachten.
    $pattern = '~\A' . preg_quote($riddle['answer'], '~') . '\z~iu';
    if (is_string($answer) && preg_match($pattern, trim($answer)) === 1) {
        $solved[$day] = true;
        $_SESSION[$solvedKey][$year] = $solved;
        respond([
            'message' => 'Richtig!',
            'solved' => true,
            'doorStates' => availableDoorStates($releasedThrough, $opened, $solved),
        ]);
    }
    respond(['message' => 'Versuch es noch einmal.']);
}

if (!isset($opened[$day])) {
    if ($devMode) {
        $_SESSION['devOpened'][$year][$day] = true;
    } else {
        $_SESSION['opened'][$year] = $day;
    }
    $doorStates[$day] = 'geöffnet';
}
respond([
    'day' => $day,
    'question' => $riddle['question'],
    'solved' => isset($solved[$day]),
    'availableThrough' => count($doorStates),
    'doorStates' => $doorStates,
]);
