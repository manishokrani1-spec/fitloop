<p align="center">
  <img src="docs/social-preview.png" alt="Fitloop: offline workouts that build your plan for you" width="100%">
</p>

<p align="center">
  <b>A free, offline workout app that builds your training plan for you.</b><br>
  Gym, home or park. No account, no ads, no tracking. Installs on your phone in 10 seconds.
</p>

<p align="center">
  <a href="https://manishokrani1-spec.github.io/fitloop/"><b>Open the app →</b></a>
  &nbsp;·&nbsp; <a href="#install-on-your-phone">Install</a>
  &nbsp;·&nbsp; <a href="#features">Features</a>
  &nbsp;·&nbsp; <a href="#how-the-plan-is-built">How it works</a>
</p>

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-c8f031?style=flat-square&labelColor=111211">
  <img alt="Works offline" src="https://img.shields.io/badge/works-offline-c8f031?style=flat-square&labelColor=111211">
  <img alt="No build step" src="https://img.shields.io/badge/build-none-c8f031?style=flat-square&labelColor=111211">
  <img alt="887 exercises" src="https://img.shields.io/badge/exercises-887-c8f031?style=flat-square&labelColor=111211">
</p>

---

<p align="center"><img src="docs/demo.webp" alt="Fitloop demo: setup, auto-built plan, exercise library, a workout with rest timer, and theme switch" width="100%"></p>

## Why Fitloop

Most workout apps want an account, a subscription, or both. Fitloop is a single web page that runs entirely on your phone. It asks a few questions, builds a plan from published training research, and then gets out of the way.

- **No guilt.** Your plan is a queue of sessions, not a calendar. Miss a day and nothing breaks: you just do the next session.
- **Works anywhere.** Tell it what equipment you have at the gym, at home or in the park. If a machine is missing, it swaps in another exercise for the same movement.
- **Private by design.** Everything stays on your device. There is no server, no account and no analytics.

## Features

- **3D muscle motion** — squat, split squat, push-up and curl on a 360° figure. Worked muscles light up from yellow (less) to red (more), with a ranked list and form guides.

<p align="center"><img src="docs/screens.png" alt="Home, workout, guided splits session, exercise library, progress, skills and Cycle Flow screens" width="100%"></p>

**Training**
- Auto-built plans from your goals (pick any mix of fat loss, muscle, strength and health), level, days per week, session length and equipment
- Full body, split, or a mix, with a "full body today" switch on any day
- Plans adjust to age, height and weight, and to limitations such as knees or lower back
- Workout mode with exercise animations, last-time numbers, auto-filled sets, rest timer, warm-up sets and one-tap swaps
- Double progression: the app tells you when to add weight
- Optional supersets, reps-in-reserve logging and tempo cues
- Short-on-time mode, light weeks every 6 weeks, and a fitness test every 4 weeks

**Programs and tools**
- 180° front and middle split programs with guided holds and progress photos
- Calisthenics skill ladders: pull-up, push-up, dip, squat, row, L-sit, handstand, pistol, front lever, muscle-up and planche
- Bodyweight routine, HIIT 20, 30-day challenges and your own custom programs
- Tabata, EMOM, AMRAP, interval timer and stopwatch
- Rest-day mobility and desk-posture routines
- Cycle Flow: optional gentle sessions and a lighter-day choice on period days

**Progress**
- Weekly streaks that never reset for one missed day
- Sets per muscle each week, a recovery view, strength trend charts and medals
- Body weight with a 7-day average, body and split progress photos
- Daily calorie, protein and water targets, and a cardio log

## Install on your phone

<p align="center"><img src="docs/install.webp" alt="Installing Fitloop on iPhone: Safari, Share, Add to Home Screen, Add, then open Fitloop from the Home Screen" width="100%"></p>

1. Open **https://manishokrani1-spec.github.io/fitloop/** in Safari on iPhone (or Chrome on Android).
2. Tap **Share → Add to Home Screen** (Android: menu → *Install app*).
3. Open it once with internet. After that it works fully offline.
4. Optional: in **Me → Offline pictures**, tap **Save all pictures** to keep the full library offline (about 19 MB).

Back up your data from **Me → Backup** before changing phones.

## How the plan is built

The rules come from published research, not guesswork:

| Rule | Source |
|---|---|
| Train each major muscle at least twice a week; about 10+ sets per muscle per week for growth | ACSM resistance training position stand (2026) |
| More weekly sets help, with diminishing returns | Pelland et al., dose-response meta-regressions |
| Rest longer than 60 s for hypertrophy; little extra gain beyond 90 s | Singer et al. 2024 |
| About 4 min of static stretching per muscle per session and 10 min per week | Sports Medicine 2025 meta-analysis |
| Lose about 0.5–1% of body weight per week; protein 1.6–2.2 g/kg | Garthe et al.; Hector & Phillips |
| Regular exercise eases period pain; relaxation work helps most | Cochrane 2019; Sports Medicine – Open 2024 |
| Cardio calories from MET values | 2024 Compendium of Physical Activities |

> Fitloop is not medical advice. If you have a health condition, are pregnant or feel pain, check with a doctor or physiotherapist first.

## Run it yourself

There is no build step. It is plain HTML, CSS and JavaScript.

```bash
git clone https://github.com/manishokrani1-spec/fitloop.git
cd fitloop
python3 -m http.server 8000
# open http://localhost:8000
```

To host your own copy, enable **GitHub Pages** on the `main` branch (root folder). When you change files, bump `V` at the top of `sw.js` so installed apps update.

## Project layout

```
index.html        the whole app
exercises.json    887 exercises (96 hand-tagged for the plan builder)
sw.js             offline cache
manifest.json     install settings
img/              exercise pictures (start and end positions)
fonts/            Inter
docs/             README images
```

## Contributing

Ideas, bug reports and pull requests are welcome. Good first contributions:

- Tag more exercises with movement patterns so the plan builder can use them
- Add pictures for skill steps (tuck front lever, frog stand and others)
- Translations

Please open an issue before large changes.

## Credits

- Exercise data and pictures: [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (public domain, Unlicense)
- 3D muscle shapes adapted from [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/), © The Database Center for Life Science, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- 3D rendering: [three.js](https://threejs.org) (MIT)
- Font: [Inter](https://github.com/rsms/inter) (SIL Open Font License)

## License

[MIT](LICENSE). Use it, change it, share it.

If Fitloop helps you train, a ⭐ helps others find it.
