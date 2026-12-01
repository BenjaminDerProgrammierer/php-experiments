<?php

date_default_timezone_set('Europe/Vienna');

$now = time();
$year = date('Y', $now);
$month = (int) date('n', $now);
$releaseMonth = 11;

// Bis zu welcher Tür reicht das Datum?
$releasedThrough = 0;
if ($month === $releaseMonth) {
    $releasedThrough = min((int) date('j', $now), 24);
} elseif ($month > $releaseMonth) {
    $releasedThrough = 24;
}

function availableDoorStates(int $releasedThrough, int $opened, array $solved): array
{
    $states = [];
    for ($day = 1; $day <= $releasedThrough; $day++) {
        if (!isset($solved[$day])) {
            $states[$day] = $day <= $opened ? 'geöffnet' : 'verfügbar';
            break;
        }
        $states[$day] = 'gelöst';
    }
    return $states;
}
