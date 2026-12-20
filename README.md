# K53 Drive

A practice game for the South African K53 driver's licence test, played on real streets from OpenStreetMap (Sandton, Midrand, Soweto, Pretoria, Polokwane, Durban, Cape Town).

- Four camera views: top-down map, behind the vehicle, bonnet, and a right-hand-drive driver's seat with working rear-view and side mirrors (press C to switch).
- Real-life driving (opens after level 1): minibus taxis that stop suddenly and pick up passengers, picking up and dropping off a friend at real shops, a trip to a real mall car park (boom gate, speed humps, one-way arrows, shoppers), and a hospital run with an ambulance to give way to. Trucks get loading and delivery bays instead.
- All 11 written official languages: English, Afrikaans, isiZulu, isiXhosa, Sepedi, Sesotho, Setswana, Xitsonga, siSwati, Tshivenḓa and isiNdebele. Pick one from the menu at the top; it starts in the browser's language and is saved to the player's account. Road signs and street names stay as they are in real life. The African-language translations still need checking by native speakers.
- Sound effects (engine, indicator ticks, gear and handbrake, examiner beeps, crash, siren, pass chime) made in the browser with no audio files, and spoken instructions: yard steps, turn directions, examiner mistakes and results. Each can be switched off with the buttons at the top or on the briefing screen, and the choice is saved. Voice uses the device's own speech; if it has no voice for the chosen language, it speaks English.
- Simple controls by default: the game does the mirror and blind-spot check when you stop or signal, holds the car on hills, and switches the indicator off after a turn, so phones show just eight buttons (signals, reverse, pause, steer, brake, gas). Tick "Full K53 controls" on the briefing screen to do observation, handbrake and indicator cancelling yourself, as in the real test.
- Pre-trip check: walk around the vehicle tapping each thing to check (tyres, lights, mirrors, leaks, licence disc, and for trucks the load, coupling and air lines), then do the in-seat checks in a safe order. Separate versions for motorcycles, cars, medium trucks and articulated trucks.
- Mock test day: pre-trip check, yard test and road test back to back with full K53 controls. Failing a part ends the test, and the result shows a scoresheet for each part.
- After every test, each mistake has a "See where it happened" map showing the spot and the last few seconds of your path.
- Installable app that works offline: add it to the home screen from the banner (Android/Chrome) or Share > Add to Home Screen (iPhone). After the first visit the game, all seven maps and your chosen language work without internet. Progress made offline syncs to your account when you reconnect. Bump `VERSION` in `sw.js` on every release.
- Learner's licence practice test, like the real one: 28 rules-of-the-road questions (pass mark 22), 28 road-sign questions (pass mark 23) and 8 vehicle-controls questions (pass mark 6) for code 1, 2 or 3, in 60 minutes and marked at the end. Also quick 10-question practice with instant explanations, and a "Practise my mistakes" list. The question bank is written for this game from the K53 rules; it is not the official question bank. Works offline and in all 11 languages.
- A no-login demo (yard test and level 1, saved on the device), plus free player accounts and cloud-saved progress (Supabase Auth + Postgres with row-level security).
- Yard test (alley docking, parallel parking, turn in the road, incline start; motorcycle slalom, U-turn, emergency stop) and six road levels marked by a K53 examiner.

Static site: open `index.html` from any web server. Map data © OpenStreetMap contributors (ODbL).
Practice game only, not affiliated with the Department of Transport.
