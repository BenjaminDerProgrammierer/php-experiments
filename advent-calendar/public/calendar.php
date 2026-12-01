<?php

date_default_timezone_set('Europe/Vienna');

$now = time();
$year = date('Y', $now);
$month = (int) date('n', $now);
$devMode = ($_GET['dev'] ?? null) === '1';

// Bis zu welcher Tür reicht das Datum?
$releasedThrough = $month === 12 ? min((int) date('j', $now), 24) : 0;
if ($devMode) {
    $releasedThrough = max($releasedThrough, 4);
}

session_start();
$opened = $devMode ? ($_SESSION['devOpened'][$year] ?? []) : array_fill(1, $_SESSION['opened'][$year] ?? 0, true);
$solvedKey = $devMode ? 'devSolved' : 'solved';
$solved = $_SESSION[$solvedKey][$year] ?? [];

function availableDoorStates(int $releasedThrough, array $opened, array $solved): array
{
    $states = [];
    for ($day = 1; $day <= $releasedThrough; $day++) {
        if (!isset($solved[$day])) {
            $states[$day] = isset($opened[$day]) ? 'geöffnet' : 'verfügbar';
            break;
        }
        $states[$day] = 'gelöst';
    }
    return $states;
}
