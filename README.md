# Second Life Lab v2 — prototype

A free, static website prototype with:
- Local profile (display name + avatar)
- Points, levels, achievements and celebratory pop-ups
- Daily missions
- Three playable mini-games
- Rule-based EcoBuddy chat (not a live AI model)
- Innovation submissions
- Demo leaderboard and community wall
- Environmental impact scenario calculator
- Eco Passport

## Run it locally
1. Download and unzip `second-life-lab-v2.zip`.
2. Open the folder.
3. Double-click `index.html` to open it in a modern browser.
4. Create your display name using the avatar button at the top-right.
5. Try missions, games, EcoBuddy and the Innovation Studio.

Progress is stored in that browser using localStorage. Use **Reset demo data** in the left menu to start again.

## Publish with GitHub Pages
1. Open your GitHub repository.
2. Upload `index.html`, `style.css`, and `app.js` to the repository's main/root folder.
3. Commit the changes.
4. Open repository **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for GitHub Pages to publish, then open the URL shown on the Pages settings screen.

## Important limitations before competition submission
This is a front-end prototype, not a production multi-user service:
- Profiles and points are saved only in the current browser/device.
- The leaderboard contains sample accounts plus the current local profile; it is not a live shared ranking.
- Community posts and project ideas are local to the current browser.
- EcoBuddy uses prewritten rules and is not connected to a live AI model.
- The impact calculator is an illustrative estimate, not a verified environmental measurement.

For a real multi-user competition platform, connect a backend such as Supabase or Firebase, configure secure authentication and database access rules, and move all point-awarding/validation logic to trusted server-side functions. Do not collect personal or sensitive information from student users. If the platform is used by a school community, add moderation, reporting, privacy information and appropriate adult oversight.

## Files
- `index.html` — page structure
- `style.css` — visual design and responsive layout
- `app.js` — interactions, game logic and local demo state
