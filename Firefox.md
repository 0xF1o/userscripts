# Testing userscripts with Firefox Dev Edition

Self-contained recipe: Firefox Dev Edition + Marionette (built-in remote protocol) + Tampermonkey. No geckodriver/Selenium/Playwright binaries. Verified on Windows 11 + Dev Edition, 2026-12.

## 0. What you need

- Firefox **Developer** Edition: accepts unsigned extensions (release Firefox refuses).
- Python client: `uv run --with marionette-driver python ...` or `pip install marionette-driver`.
- Exe (Windows): `C:\Program Files\Firefox Developer Edition\firefox.exe`.

## 1. Launch with remote control

```bash
MOZ_REMOTE_ALLOW_SYSTEM_ACCESS=1 "C:/Program Files/Firefox Developer Edition/firefox.exe" --marionette &
```

Marionette listens on `127.0.0.1:2828`. The env var is mandatory to unlock the chrome context (extension pages); without it chrome-level calls are refused. Probe the port before connecting.

## 2. Tampermonkey (once per profile)

Get the unsigned xpi from the AMO API (extension page -> `current_version.file.url`, verify sha256 against `.hash`), then:

```python
from marionette_driver.marionette import Marionette
from marionette_driver.addons import Addons
m = Marionette(host="127.0.0.1", port=2828)
m.start_session(timeout=10)
print(Addons().install("tampermonkey.xpi").id)  # -> firefox@tampermonkey.net
```

Persists in the profile's `extensions/` across restarts.

## 3. Install a userscript

Serve the repo on localhost only (`python -m http.server 39218`), then, in one session:

```python
m.execute_script('location.href="http://127.0.0.1:39218/trendshift/trendshift-dark.user.js"')
time.sleep(4)
ask = None
for h in m.window_handles:
    m.switch_to_window(h)
    if "ask.html" in m.get_url():
        ask = h
m.switch_to_window(ask)
btn = [e for e in m.find_elements("css selector", "input")
       if (e.get_attribute("value") or "").strip() in ("Install", "Update", "Save", "OK", "Reinstall")]
btn[0].click()
```

- The confirm page opens as a **separate window handle** (`moz-extension://<id>/ask.html?aid=<uuid>`); label is `Install` on fresh install, `Reinstall` on re-install.
- Success = the confirm tab closes itself (a later `page_source` raises `NoSuchWindowException`).
- The `aid` expires across browser restarts: re-trigger and click within a single session.
- On moz-extension pages `execute_script` returns undefined - use element commands or `page_source`.

## 4. Verify

- For CSS changes: load an offline mock page carrying a matching `@match`, assert `getComputedStyle` values via `execute_script`.
- Screenshot: `m.save_screenshot(open("shot.png", "wb"))` takes a file object, not a path; max height 65535 px.

## Gotchas (observed in practice, not from docs)

- One Marionette session at a time; a second `start_session()` just times out.
- `navigate()` hangs on Tampermonkey-intercepted tabs; set `location.href` via `execute_script` instead.
- `m.open(type="tab")` can raise `WinError 10053`; always `m.close()`.
- marionette_driver itself emits a harmless SyntaxWarning on import (`return` inside `finally`, in its marionette.py ~line 711).