# Abɔdiɛ

Abɔdiɛ is a lightweight, installable home-workout site with bodyweight plans for beginner, intermediate and advanced levels, plus Ghana-inspired nutrition ideas. Its original workout illustration is used in the landing page, signup form, favicon and PWA icon.

## Run locally

Serve this directory over HTTP (service workers do not work from `file://`):

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. The app can be installed from supported browsers and its core pages are cached for offline use. A hosted deployment must use HTTPS for PWA installation and service workers.

## Sign up and progress

The sign-up form creates a local profile in the browser and associates completed workout sessions with that profile. It does not create a password or authenticate against a remote identity provider. Progress remains on the current device unless cloud authentication and storage are configured.