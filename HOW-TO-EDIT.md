# Beyond The Trends — How to Edit Your Website 💅

## ✨ You now have an admin dashboard

Once the one-time setup below is done, editing your site is just like WordPress:

1. Go to **`https://YOUR-SITE-NAME.netlify.app/admin/`** (you'll swap in your real site name).
2. Log in with the email + password you set up.
3. Click into any section — **Hero, About Me, Services, Gallery, Videos, Testimonials, Booking CTA** — and edit through normal forms and upload buttons.
4. Click **Save**, then **Publish** — your live site updates automatically within a minute or two. No files, no code.

Everything below (`content/site.json`, `js/main.js`, etc.) is what the dashboard edits behind the scenes — you never need to open these yourself once it's set up.

---

## 🧰 One-time setup (do this once with Claude's help)

This site needs to live on **GitHub** (free, stores your content & history) and **Netlify** (free, hosts the site + runs your admin login). Here's the checklist:

1. **Create a free GitHub account** at github.com (skip if you already have one).
2. **Create a new empty repository** called `beyond-the-trends-website` (keep it Private or Public, your choice — don't add a README).
3. Come back and tell Claude "I made the repo" — Claude will push all the code to it for you.
4. **Create a free Netlify account** at netlify.com, sign in with GitHub.
5. Click **Add new site → Import an existing project → GitHub** → pick `beyond-the-trends-website`. Leave all build settings empty/default and click **Deploy**.
6. In your new Netlify site, go to **Site configuration → Identity** → click **Enable Identity**.
7. Still in Identity settings, scroll to **Registration** → set it to **Invite only** (so strangers can't sign up to your dashboard).
8. Scroll to **Services → Git Gateway** → click **Enable Git Gateway**.
9. Go to the **Identity** tab (top level, not settings) → **Invite users** → enter your own email → you'll get an email to set your password.
10. Visit `https://YOUR-SITE-NAME.netlify.app/admin/`, log in — you're in! 🎉

Tell Claude when you get to any step and it'll walk you through that exact screen.

---

## 🖊 What each section in the dashboard controls

| Dashboard Section | What it edits |
|---|---|
| Contact Details | Your WhatsApp number, pre-filled message, Instagram handle |
| Hero | The big headline, subtext, button, and top photo |
| About Me | Your intro text, checklist points, and photo |
| Services | All 6 service cards — name, tag (In-person/Online/Coming Soon), description |
| Gallery Photos | Add/remove/reorder photos — just click "Add" and upload |
| Videos | Add/remove your styling video clips |
| Testimonials | Add/remove client reviews and star ratings |
| Booking CTA | The bottom red "Book Your Session Now" section |
| Footer | The small line at the very bottom |

Photos and videos you upload through the dashboard are automatically saved into the `images` / `videos` folders for you — no manual file handling needed anymore.

---

## 🧑‍💻 If you ever want to edit the old-fashioned way

The files are still all here and human-readable:
- `content/site.json` — all your text and content (same structure as the dashboard forms)
- `images/`, `videos/` — your media files
- `css/style.css` — colors and design (brand color is `--accent` near the top)

But once the dashboard is live, you shouldn't need to.
