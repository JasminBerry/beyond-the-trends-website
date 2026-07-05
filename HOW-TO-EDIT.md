# Beyond The Trends — How to Edit Your Website 💅

Your website is 4 simple pieces:

| File / Folder | What it is |
|---|---|
| **`js/content.js`** | ⭐ ALL your text, services, testimonials & contact info — **the only file you edit** |
| `images/` | Your photos (hero, about, gallery) |
| `videos/` | Your .mp4 videos |
| `index.html`, `css/`, `js/main.js` | The design & structure — no need to touch |

---

## ✏️ Changing any text

1. Open `js/content.js` (right-click → Open With → TextEdit, or use VS Code).
2. Find the section you want (they're clearly labelled: HERO, ABOUT ME, SERVICES, TESTIMONIALS…).
3. Change the words **between the quotes** `" "`. Don't delete the quotes or commas.
4. Save, then refresh the page in your browser.

## 🖼 Adding / changing gallery photos

1. Drop your photo into the `images` folder (e.g. `my-look.jpg`).
2. In `content.js`, find the `gallery:` list and add a line:
   ```js
   "images/my-look.jpg",
   ```
3. To remove a photo, delete its line from the list.

## 🎥 Adding / changing videos

1. Drop the `.mp4` file into the `videos` folder.
2. In `content.js`, find the `videos:` list and add:
   ```js
   "videos/my-video.mp4",
   ```

## ⭐ Adding a testimonial

In `content.js`, find `testimonials:` and copy one whole block from `{` to `},` — then edit the quote, name, detail and stars.

## 📱 Changing your WhatsApp number or Instagram

At the top of `content.js` under `contact:` — update the number (no + or spaces) or the handle (no @).

## 🎨 Changing the brand colours

Open `css/style.css` — the colours are at the very top under `:root`
(`--accent` is your red).

---

## 👀 Previewing the site on your computer

Just double-click `index.html` — it opens in your browser. Refresh after every edit.

## 🌍 Putting it online (free)

Easiest option — **Netlify Drop**:
1. Go to https://app.netlify.com/drop
2. Drag the whole **"Beyond The Trends Website"** folder onto the page.
3. Done — you get a live link you can put in your Instagram bio.
   (You can connect your own domain later, e.g. beyondthetrends.com)

Every time you edit, just drag the folder again to update the live site.
