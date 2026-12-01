# PHP development

Requires Docker with Docker Compose. No host PHP, Node, or package installation needed.

```sh
./dev
```

Open http://localhost:8080. Edit `public/index.php` to get started. Save PHP, CSS, or JavaScript under `public/` and open PHP pages reload within about a second. PHP-generated HTML gets the reload script automatically; standalone HTML pages can include `<script src="/__dev/reload.js" defer></script>`.

## Commands

- `./dev` — start in the background and wait for a healthy server
- `./dev stop` — stop and remove the container
- `./dev logs` — follow Apache and PHP logs
- `./dev check` — syntax-check PHP files in the running container
- `./dev shell` — open a container shell

Press **Ctrl+Y** on the calendar to toggle developer mode in development or production. It sets the date-based door limit to at least 4. Doors still unlock in riddle order, and developer mode saves progress separately from the regular calendar.

The setup uses the official `php:apache` image. Source is mounted read-only; edits on the host appear immediately. Only `public/` is the application web root. PHP errors are displayed and logged, OPcache is disabled, and all HTTP responses include `Cache-Control: no-store`. Directory listings are disabled, and the server binds to localhost.

Apache blocks direct requests to `public/riddles.json` so only the PHP endpoint can serve the riddles. Keep this rule if you switch web servers.

To change the port, copy `.env.example` to `.env`, set `PORT`, and run `./dev` again. Alternatively use `PORT=8081 ./dev`. After changing Apache or PHP configuration in `docker/`, run `docker compose restart web`. To update the image, run `docker compose pull` followed by `./dev`.

This is a development setup. The `/__dev/` endpoints, displayed errors, and reload script are intended for local use only. The reload fingerprint scans `public/` and `docker/`; exclude large generated asset directories if the project grows. No database or framework is required.

## Jukebox music

- [Merry Early Christmas](https://opengameart.org/content/merry-early-christmas) by Alex McCulloch (Pro Sensory)
- [Deck The Halls](https://freemusicarchive.org/music/John_Bartmann/public-domain-lofi-xmas-sludge/deck-the-halls-1/) by John Bartmann

Both recordings are listed under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
