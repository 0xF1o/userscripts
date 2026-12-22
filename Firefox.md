# Testing userscripts with Firefox Dev Edition

Proven loop: Marionette + Tampermonkey, fully scriptable, no extra binaries.

## Launch

- Exe: `C:\Program Files\Firefox Developer Edition\firefox.exe` (Win); PATH on Linux/mac.
- Launch with `MOZ_REMOTE_ALLOW_SYSTEM_ACCESS=1` (mandatory, unlocks chrome context) and `--marionette` -> Marionette on `127.0.0.1:2828`.
- Idempotent launcher (probes the port first): `cromedbg/ff_start.sh` in the sibling tooling dir.

## Tampermonkey (one-time)

- Download the **unsigned** xpi from the AMO API (`current_version.file.url`, sha256-verify against `.hash`).
- `marionette_driver.addons.Addons().install(path)` -> persists in the profile's `extensions/` across restarts.
- Dev Edition accepts unsigned extensions; release Firefox does not.

## Install a userscript

1. Serve the repo over HTTP (`python -m http.server 39218`).
2. Navigate a tab to `<host>/<name>.user.js`.
3. Tampermonkey opens its confirm page as a **separate window handle** (`moz-extension://<id>/ask.html?aid=<uuid>`). Find it among `window_handles` and click its `Install` / `Reinstall` input with **element commands** (`find_elements` + `click`); `execute_script` returns undefined on moz-extension pages.
4. Success signal: the confirm tab closes itself (a later `page_source` raises `NoSuchWindowException: Browsing context has been discarded`).
5. Confirm `aid`s expire across restarts - re-trigger the install and click within a single session. One-shot helper: `cromedbg/ff_install.py <name.user.js> [port]`.

## Test loop

- Generate a test variant of the userscript with an extra `@match http://127.0.0.1:<port>/*` so the repo file stays clean.
- Assert with `getComputedStyle` against an offline mock fixture; screenshots via `save_screenshot(file_object)` plus Pillow crops (Marionette caps at 65535 px height).

## Gotchas

- One Marionette session at a time; a second `start_session()` just times out (not a crash).
- `navigate()` hangs on Tampermonkey-intercepted tabs; set `location.href` via `execute_script` on a normal tab instead.
- `m.open(type='tab')` can raise `WinError 10053`; always `m.close()` at the end.
- `SyntaxWarning: 'return' in a 'finally' block` from `marionette.py` is harmless.