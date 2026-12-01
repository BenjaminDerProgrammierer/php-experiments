<?php
require __DIR__ . '/calendar.php';

$doorStates = availableDoorStates($releasedThrough, $opened, $solved);
?>
<!doctype html>
<html lang="de">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Rätsel im Advent</title>
    <link rel="stylesheet" href="style.css">
    <script src="script.js" defer></script>
    <script src="jukebox.js" defer></script>
</head>

<body>
    <div class="photo">
        <img src="christmas-tree.webp" alt="" width="1440" height="961">
    </div>
    <div class="snow" aria-hidden="true"></div>
    <main data-dev-mode="<?= $devMode ? 'on' : 'off' ?>">
        <header class="intro">
            <h1>Rätsel im Advent</h1>
            <p>Ab 1. Dezember wartet jeden Tag ein Weihnachtsrätsel. Löse jedes Rätsel, um die nächste Tür am vorgesehenen Tag zu öffnen.</p>
        </header>

        <section class="calendar">
            <p id="progress" class="progress"><?= count(array_intersect_key($opened, $doorStates)) ?> von 24 Türen geöffnet</p>
            <?php if ($devMode): ?>
                <p class="message">Entwicklermodus aktiv (Strg+Y zum Beenden)</p>
            <?php endif; ?>
            <div id="doors">
                <?php for ($day = 1; $day <= 24; $day++): ?>
                    <?php
                    $state = $doorStates[$day] ?? 'geschlossen';
                    ?>
                    <button class="door" type="button" data-day="<?= $day ?>"
                            data-state="<?= $state ?>" title="<?= $state ?>" <?= $state === 'geschlossen' ? 'disabled' : '' ?>>
                        <?= $day ?>
                    </button>
                <?php endfor; ?>
            </div>
            <p id="door-status" class="message"></p>
        </section>

        <section id="riddle" hidden>
            <h2 id="riddle-title" tabindex="-1"></h2>
            <form id="quiz" method="post" action="door.php">
                <label id="question" for="answer"></label>
                <div class="answer-row">
                    <input id="answer" name="answer" autocomplete="off" required>
                    <button type="submit">Antwort prüfen</button>
                </div>
                <p id="answer-status" class="message"></p>
            </form>
        </section>
    </main>

    <aside class="jukebox" hidden>
        <div class="jukebox-cabinet">
            <div class="jukebox-display">
                <span class="jukebox-heading">Musik</span>
                <a class="jukebox-track" id="jukebox-track"></a>
            </div>
            <div class="jukebox-controls">
                <button type="button" id="jukebox-previous" title="Vorheriger Titel">
                    <?php include __DIR__ . '/icons/skip-back.svg'; ?>
                </button>
                <button type="button" class="jukebox-play" id="jukebox-play" title="Musik abspielen">
                    <span id="jukebox-play-icon"><?php include __DIR__ . '/icons/play.svg'; ?></span>
                    <span id="jukebox-pause-icon" hidden><?php include __DIR__ . '/icons/pause.svg'; ?></span>
                </button>
                <button type="button" id="jukebox-next" title="Nächster Titel">
                    <?php include __DIR__ . '/icons/skip-forward.svg'; ?>
                </button>
            </div>
            <div class="jukebox-volume">
                <?php include __DIR__ . '/icons/volume.svg'; ?>
                <input type="range" id="jukebox-volume" title="Lautstärke" min="0" max="100" value="35">
                <?php include __DIR__ . '/icons/volume-2.svg'; ?>
            </div>
            <p class="jukebox-error" id="jukebox-error"></p>
        </div>
        <audio id="jukebox-audio" preload="none"></audio>
    </aside>
</body>

</html>
