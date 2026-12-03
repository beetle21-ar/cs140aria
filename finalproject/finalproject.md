# Final Project Review Notes (What to Make Your Own)

Use this checklist to review anything in your project that could look AI-generated or uses HTML/CSS you might not have covered in CS140.

---

## 1. Writing & Content (`index.html`, `page1.html` – `page5.html`)

- [x] **Repetitive paragraph openers:** Almost every paragraph starts with *"According to..."*, *"As shared by..."*, or *"As explained by..."*. Rewrite them in your own natural way (e.g., *"In Java, people..."*, *"Growing up in Yogyakarta..."*, *"One thing I love about..."*).
- [x] **Too many em-dashes (`—`):** Almost every section uses `—` in the middle of sentences. Replace most of them with normal periods, commas, or parentheses.
- [ ] **Add your own voice & experience:** Your proposal says you want to share Javanese culture from your own perspective, especially on `index.html` and `page5.html` (Yogyakarta). Add a sentence or two of your own thoughts/memories on each page so it clearly sounds like you.
- [x] **Vary paragraph structure:** Right now every page has 2–3 blocks of the exact same length and format. Breaking up a paragraph or adding a short bullet list/personal note makes it feel much more human.
- [ ] **Empty `<img>` tags (`src=""`):** Add your real photos in `images/` and include photo credits where needed.

---

## 2. CSS Properties to Check in `finalproject.css`

For each item below, either **make sure you can explain what it does** or **simplify it** to what was taught in CS140:

- [ ] **Line 11 — `gap: 1rem 2rem;`**: Two-value `gap` (row gap + column gap). Simpler: `gap: 16px;`.
- [ ] **Lines 15, 112, 147 — `box-shadow` with `rgba(...)`**: Semi-transparent drop shadows. (Keep if you've used `box-shadow` in `family.css`, or remove if you want it flatter.)
- [ ] **Line 22 — `width: fit-content;`**: Shrinks the box to fit its text width.
- [ ] **Lines 30, 38, 60 — `letter-spacing`**: Adds space between letters.
- [ ] **Lines 55, 87 — `system-ui, -apple-system, BlinkMacSystemFont, ...`**: Long system font stack (very common in AI/template CSS). Simpler CS140 alternative: `font-family: Arial, Helvetica, sans-serif;` or `Verdana, sans-serif;`.
- [ ] **Line 61 — `text-transform: uppercase;`**: Turns nav links into ALL CAPS automatically.
- [ ] **Line 64 — `transition: color 0.2s ease, border-color 0.2s ease;`**: Smoothly animates color/border changes (not needed if you don't have `:hover` rules on `.nav-1`).
- [ ] **Lines 82, 151, 176 — `flex: 0 0 300px;`, `flex: 0 0 52px;`, `flex: 1;`**: Flexbox grow/shrink/basis shorthand.
- [ ] **Line 94 — `color: inherit;`**: Stops `<a>` tags from turning blue/purple by copying the parent's color.
- [ ] **Line 104 — `object-fit: cover;`**: Crops images to fill a fixed `width`/`height` without stretching.
- [ ] **Line 111 — `overflow: hidden;`**: Clips the top image corners so they match `border-radius: 10px`.
- [ ] **Lines 158, 177 — `min-width: 0;`**: Lets flex children shrink properly when text is long.

---

## 3. Small HTML Items to Know

- [ ] **`page3.html` (`<th scope="col">`)**: `scope="col"` tells screen readers that the `<th>` is a column header.
- [ ] **`page5.html` (line 115, `onsubmit="..."`)**: Inline JavaScript that stops the page from reloading (`event.preventDefault()`) and reveals `#form-message`. Make sure you know what it does if asked.
