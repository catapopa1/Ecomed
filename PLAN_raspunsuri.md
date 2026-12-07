# PLAN_raspunsuri.md · The owner's answers, built in one go

**Status:** built on 6 Dec 2026 (Phase 0–2 done), waiting for Cata's review on :4411. **No commits** until Cata says so.

**Source:** the owner's answers, saved in `_client/raspunsuri-proprietar-2026-12-05.txt` (text, 802 lines; the line numbers below point into it) and `.docx`. `_client/` is untracked and stays untracked.

**How it runs:**
1. **Phase 0:** the lead (main session) prepares the shared pieces, alone.
2. **Phase 1:** 4 agents work in parallel. Each owns its own files.
3. **Phase 2:** the lead integrates, checks everything, and shows Cata.

---

## 1. What Cata decided (call with the owner, 6 Dec 2026)

1. **SEO priority:**
   - the 3 service pages first: Medicină de familie, Kinetoterapie, Terapii beauty;
   - Vouchere second.
   - The hero titles and leads change toward the owner's example (lines 18–23 for the Servicii page; lines 164–167 and 332–336 for the two other pages).
2. **No blog** for this deploy (maybe the next one). Nothing on the site may link to `/blog/`.
3. **Programări online** = the Contact form, already done. Nothing new.
4. **A separate `/intrebari-frecvente/` page** with 40 questions:
   - 01–14 Medicină de familie;
   - 15–22 Kinetoterapie (8 questions, so it ends at 22, not 23);
   - 23–30 Terapii beauty;
   - 31–40 Servicii suplimentare.
   - An index like popa-insolventa's, but **in a different style and on the right**.
   - „Întrebări frecvente” goes into the header.
   - **The FAQ sections come off the 3 service pages.**
5. **Ce includem on the 3 service pages:**
   - at most 6 cards each;
   - each card shows the short text, then a „Detalii” button with an arrow;
   - on tap the same card grows, its other elements fade out, and the detailed text (adapted from the owner's) fades in;
   - closing reverses it.
   - **`/servicii/` stays as it is**, apart from its hero text and the extra-service links that now go to real pages.
6. **Echipa on the 3 service pages stays as it is.** Despre noi gets real, detailed bios from the owner's team texts (lines 112–135), shortened to what's needed.
7. **Recomandările noastre on home stay as they are.**
8. **8 „servicii suplimentare” pages**, all from one template, in the site's style with entry and exit animations:
   - Ecografie, EKG, Holter TA, Osteodensitometrie;
   - Kinetoterapie la domiciliu, Terapie cu laser, Soundsory, Forbrain.
   - Laser HPL and Neurofeedback are dropped: the owner didn't list them.
9. **„De ce ne aleg pacienții”** goes on Home, on Despre noi and on Medicină de familie (where the owner put it).
10. **Company data:**
    - GENERAL MEDICINE PRACTICE SRL · CUI 37795119 · Reg. Com. J05/1668/2017;
    - registered office = the clinic address;
    - data-protection contact = cmgenmed@yahoo.com.
11. **Texts:** ours stay the base. The owner's are used where they add something, rewritten to fit (shorter, *dumneavoastră*, no ✅ lists, no informal *tu* form).

---

## 2. Rules for every agent (put them in each agent's prompt)

**Copy**
- Romanian with comma-below ș ț; never ş ţ.
- Formal *dumneavoastră* address. The owner's „Programează-te”, „Cum alegi” become „Programați-vă”, „Cum alegeți”.
- Never use: „permanent”, „definitiv”, „revoluționar”, „garant…”, „vindecă”.
- **No invented facts:**
  - prices only from `src/data/vouchers.ts`;
  - a fact we don't have (duration, preparation, policy) is either left out or written and marked `// MOCK` (in data: `mock: true`).
- Medical answers stay general and cautious. Where it fits, end them with „Pentru un diagnostic corect, consultați medicul.”

**Design**
- Load the `ui-ux-pro-max` skill for desktop and `mobile-native` for phone before designing.
- Use what the site already has:
  - `Section` grounds (light / navy / peach / orange) with their gradients;
  - the `.liquid` glass;
  - `Button`, `Icon`;
  - sky-300/sky-500 and orange accents; Rubik.
- **No purple** except inside background gradients. **No breadcrumbs.** No face retouching.
- **Fluid scaling:** the same composition on 13" / 16" / 27" desktops and on every phone. Use `clamp()`, `vw`, `svh`; no fixed px blocks.

**Motion**
- Every page is a stage: `<div data-stage data-stage-footer>` with `.scene` children, `data-tx` transitions, and `[data-in]` content (`--i` stagger) that enters when the scene is `settled` and leaves when it unsettles.
- Copy the pattern from `ServicePage.astro` or `despre-noi/index.astro`.
- With reduced motion or no JS, everything is visible, stacked.

**Phone (how Cata wants it)**
- Checked at **440×956** and 390×844 in DevTools.
- Each scene is **one full screen**, and its content is never cut off.
- Text centred and **large enough** (Cata has complained about small text).
- Images and maps in landscape, never tall portraits.
- Layouts stacked, tap targets ≥ 44 px, nothing that only works on hover.
- One swipe = one scene (`pager.ts`). A long list reads freely through `[data-free]`.

**Work**
- **Edit only the files you own** (tables below). If you need a change in someone else's file, say so in your report; don't make it.
- **Don't run `astro build`.** The lead runs one dev server on **:4472**. Check your pages there and take screenshots with headless Chrome over CDP, one at a time, at 1440×900 and 440×956.
- No long scroll simulations, no commits, never touch `public/contact.config.php`.
- **The report at the end** lists: files changed, what is MOCK, what you couldn't do, and the screenshot paths.

---

## 3. Phase 0 · Lead, before the agents (sequential)

1. **Company data:** `src/data/site.ts` → `company`:
   - `cui: '37795119'`, `regCom: 'J05/1668/2017'`;
   - `seat`: the clinic address (street + `410028 Oradea, jud. Bihor`);
   - `privacyContact: 'cmgenmed@yahoo.com'`.
   - Check that the 3 legal pages no longer show a placeholder.
2. **`SEO.md` updated** (the agents read their values from here):
   - **§2 priority:** the 3 service pages, then Vouchere.
   - **New H1s, leads, titles and metas** (titles ≤ 60 characters, metas ≤ 160, checked by script):
     - Servicii hub: H1 „Clinică medicală în Oradea pentru întreaga familie”; lead „Medicină de familie, recuperare medicală, investigații și terapii specializate, într-un singur loc.”; the title stays „Servicii medicale Oradea | Clinica Ecomed”.
     - Medicină de familie: H1 stays. New lead and meta built from the owner's line 29: consultații adulți și copii, prevenție, boli cronice, EKG, Holter TA, ecografie, CAS Bihor. **The title does not take „Medic de familie Oradea”**: home targets that keyword.
     - Kinetoterapie: H1 „Recuperare medicală și kinetoterapie în Oradea”; lead from line 167; title „Recuperare medicală și kinetoterapie Oradea | Clinica Ecomed” (60).
     - Terapii beauty: H1 „Terapii beauty și remodelare corporală în Oradea”; lead from line 336, shortened; title under 60.
     - Home: H1 and title stay. They hold „medic de familie Oradea”, and the domain matches.
   - **§3 URLs:**
     - `/intrebari-frecvente/`;
     - the 8 pages: `/ecografie/`, `/ekg/`, `/holter-ta/`, `/osteodensitometrie/`, `/kinetoterapie-la-domiciliu/`, `/terapie-laser/`, `/soundsory/`, `/forbrain/`;
     - `/investigatii-medicale/` and `/neurofeedback/` are dropped;
     - blog deferred.
   - **§4:** title, meta, H1 and primary keyword for the FAQ page and the 8 pages.
     - `/kinetoterapie-la-domiciliu/` takes „kinetoterapie la domiciliu Oradea”. The voucher group page keeps the gift intent.
3. **Redirects** in `public/.htaccess`:
   - `/blog/`, `/hello-world/`, `/category/…`, `/author/…`, `/feed/`, `/?p=1` → `/` with **302**, temporary, because the blog comes later;
   - `/investigatii-medicale/` → `/ekg/` 301, in case anything links to it.
4. **Icons:** add to `Icon.astro` everything the agents will need, so nobody else edits that file:
   - `help` (a circle with ?), `pill`, `file`, `shield`, `baby`, `scan`, `ear`, `target`, `plus`, `minus`, `award`, `list`;
   - plus anything else Phase 1 asks for, added by the lead in Phase 2.
5. **Shared pieces pulled out of `ServicePage.astro`** (pure move, no visual change; before and after screenshots must be identical):
   - `src/components/servicii/StepGraph.astro`: the „Pas cu pas” line graph, with its CSS and the draw-in;
   - `src/components/servicii/CallScene.astro`: the call box (number, address, hours) and the buttons, with a `faqHref` prop for a „Întrebări frecvente” button.
6. **`src/data/why.ts`**: the 7 points of „De ce ne aleg pacienții” (lines 577–584). Each point is short, ≤ 6 words, with an icon and one line of explanation (≤ 14 words, ours):
   1. Medicină de familie pentru adulți și copii
   2. Contract cu CAS Bihor
   3. Investigații în clinică
   4. Recuperare medicală și kinetoterapie
   5. Abordare personalizată
   6. Monitorizare pe termen lung
   7. Accent pe prevenție
7. Start the dev server on **:4472**. Stop the preview on 4411 during the work.

---

## 4. Phase 1 · The 4 agents in parallel

### Agent A · Întrebări frecvente + header + footer

**Owns:**
- `src/data/faq.ts` (new);
- `src/pages/intrebari-frecvente/index.astro` (new);
- `src/components/faq/*` (new);
- `src/data/nav.ts`, `src/components/Header.astro`, `src/components/Footer.astro`.

**Data** (`faq.ts`):
- `{ n, cat, q, a: string[], link?: {label, href}, src: 'owner' | 'mock' }`;
- `cat` is one of `medicina-de-familie | kinetoterapie | terapii-beauty | servicii-suplimentare`;
- `src: 'owner'` only for the 8 answers the owner marked „CORECT” (lines 139–146, 450–457) and for Q23.
- Each answer is 1–4 short lines.
- `link` points to the page that answers it more fully (service page, extra-service page, Contact).

**The 40 questions** (wording can be polished; the topic and order stay):

| # | Question | Source / note |
|---|---|---|
| **Medicină de familie** | | |
| 01 | Consultațiile sunt decontate de CAS? | owner ✔ (139) |
| 02 | Îi pot aduce și pe copii? | owner ✔ (141) |
| 03 | Cum mă transfer de la alt medic de familie? | owner ✔ (143) |
| 04 | Pentru o boală cronică trebuie să vin de fiecare dată? | owner ✔ (145) |
| 05 | Ce acte sunt necesare pentru înscriere? | documents from the Înscriere tab in `servicePages.ts` |
| 06 | Pot veni la consultație dacă nu sunt înscris pe listă? | MOCK, owner to confirm |
| 07 | Ce analize sunt recomandate anual? | general; mention „peste 40 de ani: tensiune, glicemie, colesterol” (line 490) |
| 08 | Cât durează o consultație? | MOCK, owner to confirm |
| 09 | Pot primi rețetă compensată? | line 64 |
| 10 | Când sunt necesare controalele preventive? | lines 81–84, rewritten |
| 11 | Pot face EKG și Holter TA în aceeași zi? | MOCK, owner to confirm |
| 12 | Ce investigații se fac în clinică? | ecografie, EKG, Holter TA, osteodensitometrie, with links |
| 13 | Eliberați adeverințe pentru școală, sport sau angajare? | lines 63–69 |
| 14 | Cum fac o programare? | phone, Contact form, by appointment, hours from `site.ts` |
| **Kinetoterapie** | | |
| 15 | Kinetoterapie sau antiinflamatoare: ce e mai bine pentru durere? | **Cata's point** (rules below) |
| 16 | Am nevoie de trimitere? | current page FAQ |
| 17 | Câte ședințe sunt necesare? | current page FAQ |
| 18 | Kinetoterapia și terapiile cu aparatură sunt dureroase? | current answer + the owner's question |
| 19 | Pot face recuperare după o operație? | lines 203–211 |
| 20 | Pot face recuperare dacă am hernie de disc? | lines 213–220 |
| 21 | Pot combina kinetoterapia cu fizioterapia? | MOCK, general |
| 22 | Când apar primele rezultate? | MOCK, general, no promises |
| **Terapii beauty** | | |
| 23 | Cine se ocupă de terapiile beauty? | owner (447): Dr. Teușdea Alina |
| 24 | Sunt dureroase procedurile? | owner ✔ |
| 25 | Câte ședințe are un pachet? | owner ✔ |
| 26 | Există contraindicații? | owner ✔ |
| 27 | Pot oferi un pachet cadou? | owner ✔ |
| 28 | Ce zone se pot trata la remodelarea corporală? | lines 343–349 |
| 29 | Când se văd rezultatele? | MOCK, no promises |
| 30 | Pot combina tratamentele pentru corp și pentru față? | MOCK |
| **Servicii suplimentare** | | |
| 31 | Cum mă pregătesc pentru ecografie? | MOCK (à jeun for the abdomen) |
| 32 | Ecografia doare? Are radiații? | line 42 |
| 33 | Când este util un EKG? | line 50 |
| 34 | Cum decurge monitorizarea Holter TA? | line 55 |
| 35 | Pot face duș cât port Holterul? | MOCK, general |
| 36 | Când este recomandată osteodensitometria? | MOCK, general |
| 37 | Veniți și acasă pentru kinetoterapie? | current kineto answer (packages of 10 or 15 days, the consultation paid separately) |
| 38 | Pentru ce se folosește terapia cu laser? | lines 233–239 |
| 39 | Ce este Soundsory și cui i se potrivește? | MOCK; owner to confirm |
| 40 | Ce este Forbrain și cum se folosește? | MOCK; owner to confirm |

**Q15, Cata's point, written carefully:**
- Anti-inflammatory pills take the pain away **fast, for the short term**.
- Taken for a long time or in large doses they **can irritate the stomach** (and have other side effects).
- Kinetoterapia works on the cause: results come in a few weeks and **hold over the medium and long term**.
- They can be combined when the doctor recommends it.
- Don't start or stop medication without talking to the doctor.
- Link to `/kinetoterapie/`.

**The page:**
- `Base` + a stage:
  1. hero scene;
  2. the list section, which reads freely (`[data-free]`);
  3. call scene (`CallScene`);
  4. footer rise.
- Schema: WebPage + **FAQPage with all 40**. Title and meta from `SEO.md`.

**Desktop design:**
- **Hero** (light):
  - chip „Clinica Ecomed · Oradea”, H1 „Întrebări frecvente”, a short lead;
  - **4 category tiles** as jump links, each with its colour (MF `#7FB0EC`, Kineto `#FFB547`, Beauty `#FF9C7E`, Suplimentare `#A9CBEE`), name, icon and range in big type: „01–14”, „15–22”, „23–30”, „31–40”;
  - call button.
- **List + index on the right:**
  - Left (≈ 64%): the 4 categories, each opening with a header (colour bar, name, range, link to its service page). The questions are rows: number in a coloured circle + question + a +/− that turns into ×.
  - **The answer opens smoothly** (the `grid-template-rows` 0fr→1fr pattern from the service-page FAQ). One question open at a time. Answers are in the HTML (SEO).
  - **Right (≈ 30%): a sticky index panel** (liquid glass, vertically centred, *not* popa's plain number column):
    - the 4 categories stacked, each a row with a colour dot + name + range;
    - **the current category expands** into a grid of number chips (14 / 8 / 8 / 10); the others show only their range;
    - a thin progress line along the panel's edge fills with scroll;
    - the chip of the open question is orange; the current category is marked by scrollspy;
    - a click on a chip glides to the question and opens it.
  - At the bottom of the panel: „Nu ați găsit răspunsul?” + call button.

**Phone design:**
- The hero is one full screen: H1 + the 4 tiles in a **2×2 grid**, large, each with its range, then the call button.
- The list reads freely (`[data-free]`):
  - the right index becomes **a sticky pill bar under the header** with the 4 categories and their ranges;
  - the current one is highlighted and kept in view (horizontal auto-scroll); a tap glides to it.
- Questions full width, text ≥ 1.05 rem, the number circle visible, tap target ≥ 48 px. Category headers centred.

**Behaviour:**
- `/intrebari-frecvente/#intrebarea-15` glides to the question and opens it.
- `#medicina-de-familie`, `#kinetoterapie`, `#terapii-beauty`, `#servicii-suplimentare` jump to the categories.
- The open state goes in the URL hash (`history.replaceState`), so a question can be sent as a link.

**Header and footer:**
- `nav.ts`:
  - `TOP` gets `{ href: '/intrebari-frecvente/', label: 'Întrebări frecvente', short: 'Întrebări', icon: 'help' }` between Despre noi and Contact;
  - `AUX_SERVICES` is built from `AUX` in `services.ts` (Agent C sets the real hrefs).
- **Desktop header:**
  - the label shows `short`. Check that the bar fits at 1280 and 1440 with no wrap;
  - the Servicii panel gets a second column, **„Servicii suplimentare”**, with the 8 links grouped under Investigații and Terapii, compact, with icons;
  - the phone menu gets the same list under Vouchere cadou, plus the FAQ row (full label).
- **Footer:**
  - remove the `/blog/` link;
  - add a line with the operator: „GENERAL MEDICINE PRACTICE SRL · CUI 37795119 · J05/1668/2017” (from `site.ts`), next to the legal links;
  - the approved layout stays the same.

**Done when:**
- 40 questions; 0 links to `/blog/` on the whole site;
- the index and scrollspy work; the deep links open the right question;
- the FAQPage schema is valid;
- header without wrap at 1280/1440/1920;
- phone at 440×956 and 390×844 with the pill bar working.

---

### Agent B · The 3 service pages + the hub hero

**Owns:**
- `src/data/servicePages.ts`;
- `src/components/servicii/ServicePage.astro`;
- `src/pages/{medicina-de-familie,kinetoterapie,terapii-beauty}/index.astro`;
- `src/components/servicii/ServiciiStage.astro` (**hero only**);
- `src/pages/servicii/index.astro`.

**Tasks:**
1. **Heroes:** H1, lead, `seoTitle`, `seoDescription` from `SEO.md` (Phase 0) for the 3 pages. Servicii hub: H1 + lead only; the rest of the page stays exactly as it is.
2. **Remove the FAQ scene** from `ServicePage.astro`, along with its CSS and JS, the `faq` field in the data and the FAQPage schema in the 3 pages.
   - Scene numbering follows on (`num()` already counts by `keys`).
   - In the call scene (`CallScene`) add a secondary button „Întrebări frecvente” → `/intrebari-frecvente/#<id>`.
3. **„De ce ne aleg pacienții”:** an optional `why?: true` slot in the data; **only Medicină de familie** turns it on. It renders `<WhyUs />` (Agent D) as a scene after „Pas cu pas”.
   - If D isn't done yet, leave the slot and the lead wires it in Phase 2.
4. **Ce includem, max 6 cards, short first and detailed on demand.**

**Data:** every item becomes `{ icon, t, d, more: { title, intro, list?: string[], links?: {label, href}[] } }`.
- `more.intro` ≤ 45 words, `list` ≤ 8 items of ≤ 4 words, adapted from the owner's text.
- The 6 cards per page:

| Medicină de familie | Detailed text from (lines) |
|---|---|
| Consultații adulți și copii | 33–34 + bilanț pediatric 76–79 |
| Prevenție și controale periodice | 36–38 + 81–84 + stil de viață 71–74 |
| Boli cronice, urmărite în timp | 86–96 (the list of 6 conditions) |
| Investigații în clinică | ecografie 40–42, EKG 47–50, Holter TA 52–55, osteodensitometrie. `links` to the 4 extra pages |
| Analize și teste rapide | 57–59 |
| Rețete, trimiteri și adeverințe | 61–69 (the list) |

Înscriere stays in the switch scene, not as a card. Most current short texts stay; adjust them only where the card's subject changes.

| Kinetoterapie | Detailed text from (lines) |
|---|---|
| Evaluare și plan | 172–175 |
| Recuperare după operații și accidentări | 203–211 + recuperare sportivă |
| Dureri de spate și articulații | 213–220 + the afecțiuni list 184–200 (pick ≤ 8) |
| Terapii cu aparatură | 226–248: Shockwave, laser, ultrasunete, electrostimulare, crioterapie, one line each. Link to `/terapie-laser/` |
| Drenaj limfatic și Deep Oscillation | 250–255 |
| Kinetoterapie la domiciliu | 257–264. Link to `/kinetoterapie-la-domiciliu/` |

| Terapii beauty | Detailed text from (lines) |
|---|---|
| Remodelare corporală | 341–354 |
| Tratamente anticelulitice | 357–367 + drenaj estetic 369–376 |
| Tratamente faciale și rejuvenare | 377–394 |
| Lifting fără bisturiu | 397–408 |
| Cuperoză și cearcăne | 410–424 |
| Pachete cadou | 427–430 + link to `/vouchere/` |

**Card expansion, in the ring gallery:**
- Only the **front card** has the „Detalii” button: a pill with an arrow at the bottom of the card. On the side cards it is inert.
- **Opening:**
  1. the ring locks (no drag, keys or swipe), and the arrows and dots fade out and are disabled;
  2. the side cards fade to 0;
  3. the card's content (tag, number, icon, title, divider, short text, button) fades out in ~180 ms;
  4. the card grows in its own plane: desktop ≈ 1.35×`--w` wide and ≈ 1.3× tall, the stage growing with it; phone ≈ 92vw and as tall as the screen allows under the title;
  5. the detail fades in with a small rise (~250 ms, stagger): a small eyebrow with icon + short title, an h3 with the long title, the intro, the list as chips or 2 columns, links as pills, and „Înapoi” (arrow left) at the bottom plus × at the top right.
- **Closing** is the exact reverse: „Înapoi”, ×, Esc, a click outside the card, and **automatically when the scene unsettles** (the page moves on).
- **It must fit without inner scroll:** at 1280×720 and up on desktop, and at 440×956 and 390×844 on phone.
  - Only below 700 px of height may the detail scroll inside.
  - Check in `pager.ts` that a vertical swipe on an open card doesn't break paging (`.rg` has `data-sideways`).
- **Accessibility:**
  - `aria-expanded` / `aria-controls` on „Detalii”, `role="region"` on the detail;
  - focus goes to the detail's h3 on open and back to „Detalii” on close.
- **Without JS:** the cards are stacked with the detail visible under each one. **Reduced motion:** an instant swap, no growth.
- **Same look on all 3 pages** (it's the shared template). The card keeps the service colour `--c`.

**Done when:**
- the 3 pages have the new hero, 6 cards each with a working detail, no FAQ, and the FAQ button in the call scene;
- the hub has its new hero and is otherwise unchanged;
- screenshots: 1440×900 and 440×956, each card closed and open (at least 2 per page).

---

### Agent C · The 8 „servicii suplimentare” pages

**Owns:**
- `src/data/services.ts` (the whole file; MAIN doesn't change);
- `src/data/auxPages.ts` (new);
- `src/components/servicii/AuxPage.astro` (new);
- `src/pages/{ecografie,ekg,holter-ta,osteodensitometrie,kinetoterapie-la-domiciliu,terapie-laser,soundsory,forbrain}/index.astro`;
- `src/assets/clinica/*` (new).

**`services.ts`:**
- `AUX` keeps only the 8 services (Laser HPL and Neurofeedback are dropped), with `href` set to the new pages and `mock` kept on the invented facts.
- The hub's Servicii suplimentare list updates on its own from this data.

**Images:**
- copy from `M/clinica/`: `ecografie.png`, `ekg_B.png`, `tensiune.png` (Holter), `osteodensitometrie.png`. These are the AI stills approved for the TV video; Cata can veto them at review;
- Kineto la domiciliu → `assets/grupe/grupa-domiciliu.jpg`; Laser → `assets/grupe/grupa-piele.jpg`;
- Soundsory and Forbrain have no image: use the composition of rings + a large icon (`headphones`, `ear`), as in the hub's `.ax-art`;
- `astro:assets`, landscape, AVIF/WebP, Romanian alt text.

**Template (`AuxPage.astro`), the same scenes for all 8:**

| # | Scene | Ground · tx | Content |
|---|---|---|---|
| 1 | Hero | light | chip (Investigații / Terapii), H1 „X în Oradea”, lead, 3 tags, call + „Cum decurge”; on the right the photo in a white frame on a plate tilted in the group colour (like the Despre noi photos), entering from the side |
| 2 | Ce este și când se recomandă | navy · zoomslide | a short explanation (≤ 60 words) + „Recomandat pentru” chips (≤ 6) |
| 3 | Cum decurge | peach · blinds | `StepGraph` with 3–4 steps |
| 4 | Bine de știut | light · iris | 3–4 fact tiles (Durată, Rezultat, Pregătire, Cine o face) + link „Întrebări despre X” → `/intrebari-frecvente/#intrebarea-N` |
| 5 | Programare | navy · lift | `CallScene` + links to the main page it belongs to and 2 related services; footer rise |

- **Links:** each page belongs to a main page. Ecografie, EKG, Holter and Osteodensitometrie → Medicină de familie; Domiciliu and Laser → Kinetoterapie; Soundsory and Forbrain → Servicii.
- **Schema:** MedicalWebPage + Service (provider `#clinic`, areaServed Oradea). Title, meta and H1 from `SEO.md`.
- **Content per page** (`auxPages.ts`):
  - Ecografie 40–42; EKG 47–50; Holter 52–55; Osteodensitometrie (ours, general); Domiciliu 257–272 + the VIP prices from `vouchers.ts`; Laser 233–239 + the dermatological laser from the Piele group;
  - Soundsory and Forbrain: general, cautious descriptions, **all MOCK**, for the owner to confirm;
  - every fact we don't have is MOCK.
- **Phone:** each scene one screen.
  - Hero: photo on top (landscape), text centred below.
  - Fact tiles 2×2.
  - The step graph fills the screen (as on the service pages).

**Done when:**
- 8 pages render and are linked from the hub;
- screenshots of the hero + one other scene per page, at 1440×900 and 440×956.

---

### Agent D · Despre noi + „De ce ne aleg pacienții” + Home

**Owns:**
- `src/data/team.ts`;
- `src/pages/despre-noi/index.astro`;
- `src/components/ui/WhyUs.astro` (new);
- `src/components/home/HomeStage.astro`.

**Bios:**
- For each of the 4 people, **2–3 sentences, ~45–60 words**, from lines 118–129. Keep:
  - what the person does in the clinic;
  - their approach.
- Drop the generic phrases.
- Write `bioMock: false` and remove the MOCK note from the header comment.
- Names and titles exactly as in FACTS §3. The chips stay.
- **Phone:** the photo + name + role + chips + bio must fit in 440×956 and 390×844. Adjust the photo height through the existing formula if needed.

**`WhyUs.astro`:**
- Props: `ground`, `seed`, `eyebrow?`, `title?` (default „De ce ne aleg pacienții”). The points come from `src/data/why.ts` (Phase 0).
- **Desktop:**
  - centred title;
  - the 7 points as liquid glass tiles in a balanced layout (4 + 3, the second row centred), each with an icon in a disc, a number and its line;
  - entrance with stagger, the icons scaling in.
- **Phone:** a list of 7 rows (icon + title + line), centred in one screen, with no tiny text.

**Placement:**
- **Home:** a new scene after Servicii, before Vouchere (navy or orange ground, so the alternation stays right). Home's other scenes don't change.
- **Despre noi:** the last scene after the 4 people. The call + Contact buttons move here from the last person; the footer rises from here.
- Medicină de familie is wired by Agent B or the lead.

**Done when:**
- 4 real bios;
- WhyUs on Home and Despre noi, with entrance and exit;
- screenshots at 1440×900 and 440×956.

---

## 5. Phase 2 · Lead: integration and checks

1. Wire WhyUs into Medicină de familie if Agent B left only the slot. Add any icons the agents asked for.
2. One `astro build` + `astro check`, 0 errors.
3. **Scripts across the site:**
   - titles ≤ 60 and metas ≤ 160;
   - no ş ţ;
   - 0 banned words;
   - no informal *tu* forms in the new text (grep „-te ”, „tău”, „ta ”, „alegi”, „faci”);
   - every internal `href` points to a page that exists; 0 links to `/blog/`.
4. **Schema:** FAQPage on the FAQ page only; MedicalWebPage + Service on the 8 pages; valid JSON-LD.
5. **Screenshots of every new or changed page** at 1280×800, 1440×900, 1920×1080, 440×956, 390×844. Also reduced motion and no JS on the FAQ page and one service page.
6. Fix what doesn't match this plan, without changing the design approved so far.
7. Update memory: the decisions of 6 Dec, the new pages, the FAQ.
8. Rebuild, preview on **:4411**, and show Cata: the URLs + the list of MOCK items for the owner (the questions marked MOCK, Soundsory/Forbrain, durations). **Wait for OK. Don't commit.**

---

## 6. Left out on purpose (later, if Cata wants)

- **Blog:** the owner's 23 topics (lines 627–800) wait for the next deploy.
- **Owner ideas we are not building:**
  - separate pages for Shockwave, Deep Oscillation, drenaj, recuperare după operații. Existing pages already target those keywords: the voucher groups and Kinetoterapie;
  - splitting the menu „cu identități vizuale distincte”.
- **The longer Despre noi texts** (mission, values, the doctor's message, lines 549–575): available, not used now.
- **The owner's 5 home slogans** (lines 478–482): the recommendations stay as they are (Cata).
- **Prices for services without vouchers:** none, as the owner wants (lines 462–469).
