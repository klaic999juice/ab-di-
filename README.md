# Abɔdiɛ

Abɔdiɛ is a lightweight, installable home-workout site with separate Home, Workouts/Tracker, Nutrition, About, and Sign-up/Profile pages. Workout plans cover beginner, intermediate and advanced levels, with Ghana-inspired nutrition ideas and a floating WhatsApp guidance link. The PWA icon is a capital A.

## Run locally

Serve this directory over HTTP (service workers do not work from `file://`):

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. The app can be installed from supported browsers and its pages are cached for offline use. Cloudinary photos are cached after they load once. A hosted deployment must use HTTPS for PWA installation and service workers.

## Sign up and progress

The sign-up form creates a local profile in the browser and associates completed workout sessions with that profile. It does not create a password or authenticate against a remote identity provider. Signing out leaves saved progress on the device; progress is not synced between devices.