# PROJECT.md — Shyam Sundar Chandiwala Showcase Website

Single source of truth for the build. All business facts below were extracted from https://shyamsundarchandiwala.com/ (home, /store/, /about-us/, /contact-us/) on 2 Dec 2026. Items marked [CONFIRM] are inconsistent or unverified on the source site. Do NOT publish them as fact until the client confirms. Never invent facts that are not in this file.

## 1. Project summary

| Item | Value |
| :--- | :--- |
| Client | Shyam Sundar Chandiwala (silver jewellery, silverware, idols and gifts retailer) |
| Brand line | "The Shine of Purity" |
| Hero statement | "A Legacy of Silver. A Tradition of Trust." |
| Type of site | Showcase / marketing site only. No cart, no checkout, no payments. |
| Primary goals | 1) Brand prestige, 2) drive WhatsApp enquiries, 3) drive showroom visits via a store finder |
| Primary CTAs | "Enquire on WhatsApp", "Find a Showroom", "Call Us" |
| Existing site | https://shyamsundarchandiwala.com/ (WordPress/Elementor/WooCommerce). Keep as the main e-commerce site |
| Reference for feel and motion | https://www.swarovski.com/en-IN (see section 7). Inspiration only. Copy no assets, text or branding |
| Build tool | Google Antigravity |

## 2. Brand identity

- Name (display): Shyam Sundar Chandiwala. Short form: SSC.
- Tagline: The Shine of Purity
- Values stated by the client: Purity, Precision, Trust. Also price transparency, thoughtful design.
- Category positioning: 92.5 sterling silver jewellery, silverware/utensils, silver idols, silver gifts.
- Logo files (download, do not hotlink):
  - Black logo: `2025/06/SSC-LOGO-BLACK.png`, `2025/06/SSC-LOGO-BLACK-1.png`
  - Large logo (social/OG): `2025/12/SSC-logo-01-scaled.png`
  - Favicon source: `2025/04/cropped-Frame-48098044-270x270.png`
  - (Base URL for all uploads: `https://shyamsundarchandiwala.com/wp-content/uploads/`)
- Colour palette: PROPOSED, confirm against the logo. The site must feel like silver, not gold.
  - Ink `#111214` · Charcoal `#1B1D21` · Ivory `#F6F4EF` · Silver `#C9CCD1` · Pale silver `#E9EBEE` · Accent (restrained, single use) `#8C7A5B`
- Fonts: PROPOSED. Display: Cormorant Garamond (or Playfair Display). Body/UI: Jost or Inter. Always include fallback stacks.
- Tone of voice: warm, trustworthy, heritage-proud, premium but not cold. Simple English. Short sentences.
- Fix source typos when reusing copy: "celebrationss", "Eaarings", "Phote Frame", "Antick Glass", "NEW ARIVAL", "Siv Pariwar" (→ Shiv Parivar), "Hall Mark" (→ Hallmark), "Verity of Designs" (→ Variety), "Countinues", "gaurantee".

## 3. Company story (use as the About copy base; light editing allowed)

- Founded by Mr. Sundar Bhalotia and Shyam Bhalotia. A trusted name in silver built on quality, craftsmanship and lasting relationships.
- Mission: bring the timeless elegance of fine silver craftsmanship to discerning customers across India, with purity, thoughtful design, price transparency and trusted quality.
- Vision: high-visibility, high-credibility retail destinations across India that stand for Purity, Precision and Trust. Each showroom offers silver jewellery, silverware, gift items and divine religious idols.
- Community promise: support local economies and celebrate the cultural heritage of the communities served.
- Founders' group: brothers Shyam and Sundar Bhalotia lead a group spanning real estate, healthcare and lifestyle ventures.
- [CONFIRM] The site says both "over seven decades of entrepreneurial experience" and "over 30 years of business integrity". Do not print either number until the client confirms.
- Claim "Over 100,000 designs completed for happy clients" appears on the About page. [CONFIRM] before using as a stat.

### Team (names/titles as listed on the source About page)

| Name | Title on source | Photo |
| :--- | :--- | :--- |
| Sundar Bhalotia | Founding pillar | `2026/10/SUNDAR.webp` |
| Shyam Bhalotia | Founding pillar | `2025/09/Screenshot-2025-09-22-140301-1.png` (low quality, request a better photo) |
| Shilpa Bhalotia | Founder | `2026/10/shilpa.webp` |
| Tejas Bhalotia | Management | `2026/10/Tejas-Bhalotia.webp` |
| Ravi Bhalotia | Management | `2026/10/Ravi-Bhalotia.webp` |
| Amit Kumar Tiwari | General Manager | `2026/10/AMIT-SIR.webp` |

- [CONFIRM] the source image alt text calls Shilpa "CEO" while the visible title is "Founder". Get client approval before showing any individual team member.

## 4. Contact (global)

- Main phone / WhatsApp: `+91 86532 81818` → `tel:+918653281818`, `https://wa.me/918653281818`
- Email: `info@shyamsundarchandiwala.com`
- Help desk hours: Mon–Sun, 10:30 AM – 9:00 PM
- Company profile PDF: `2025/05/Profile.pdf` (offer as "Download Profile")
- Social:
  - Facebook: https://www.facebook.com/sschandiwala/
  - Instagram: https://www.instagram.com/shyamsundar_chandiwala/
  - X: https://x.com/SSC_LLP
  - LinkedIn: https://www.linkedin.com/in/shyamsundarchandiwala/
  - YouTube: https://www.youtube.com/@shyamsundarchandiwala
- Brand video (YouTube): https://www.youtube.com/watch?v=C2ky92HfEKw (id `C2ky92HfEKw`)
- Contact form fields on the source: Name, Email, Phone, Subject, Message (optional). The showcase site should send enquiries to WhatsApp or email, with no backend in v1.

## 5. Showrooms (21 listed on /store/ + 1 upcoming)

Hours: 10:30 AM – 9:00 PM unless marked. All numbers are +91 and work on WhatsApp per the source (wa.me links). Generate `src/data/stores.json` from this table. It is the only source of store data in the codebase.

| # | Store | State | Address (as on source) | Pincode | Phone | Hours | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Kolkata – Kankurgachi | West Bengal | Ground floor, Shree Heights, 37, Kankurgachi Rd, Phool Bagan, Kankurgachi, Kolkata 700054 | 700054 | 9046303011 | 11:00–21:00 | Open |
| 2 | Kolkata – Bhowanipore | West Bengal | 63A, Ashutosh Mukherjee Rd, Paddapukur, Bhowanipore, Kolkata 700025 | 700025 | 9239423455 | 10:30–21:00 | Open |
| 3 | Kolkata – CC2 (Newtown) | West Bengal | Shop No 10A, Ground Floor, City Centre 2, Block B, Biswa Bangla Sarani, Dashadrone, Action Area IID, Newtown, Kolkata 700157 | 700157 | 7384397111 | 10:30–21:00 | Open |
| 4 | Durgapur | West Bengal | Upper Ground Floor, Junction Mall, City Center, Durgapur 713216 | 713216 | 8670481999 | 10:30–21:00 | Open |
| 5 | Asansol | West Bengal | Grand Trunk Rd, opposite SENCO GOLD, Munshi Bazar, Asansol 713301 | 713301 | 8670743111 | 10:30–21:00 | Open |
| 6 | Siliguri | West Bengal | J Block, Ground Floor, Store Code J003, City Centre Mall, near Life Style, Uttorayon Twp, Siliguri 734010 | 734010 | 7384417111 | 10:30–21:00 | Open |
| 7 | Burdwan | West Bengal | 40, G.T. Road, Near Tinkonia Bus Stand, Opp. Fancy Market, Burdwan 713101 | [CONFIRM] 713101 vs 713301 | 9046668434 | 10:30–21:00 | Open |
| 8 | Purulia | West Bengal | JL No. 292, Ward No. 01, Holding No. 93, Deshbandhu Rd, below Land Mark Hotel, Mouja, Purulia 723101 | 723101 | 9232799995 | 11:00–21:00 | Open |
| 9 | Ranchi (Lalpur) | Jharkhand | Ground floor, 712/C, Circular Rd, near Hotel City Palace, P&T Colony, Lalpur, Ranchi 834001 | 834001 | 9144484286 | 10:30–21:00 | Open |
| 10 | Dhanbad (Ozone Galleria Mall) | Jharkhand | The Ozone Galleria Mall, Sugiadih, Sahayogi Nagar Sector II, Saraidhella, Dhanbad 828127 | 828127 | 9288206263 | 11:00–21:00 | Open |
| 11 | Deoghar | Jharkhand | Vioray Mall, G12, Netaji Subash Rd, Williams Town, Deoghar 814112 | 814112 | 9973950500 | 10:30–21:00 | Open |
| 12 | Bokaro | Jharkhand | B-19, City Centre, Sector-4, Near PNB Bank, Bokaro Steel City 827004 | [CONFIRM] 827004 vs 723101 | 8579009001 | 11:00–21:00 | Open |
| 13 | Gaya | Bihar | Opposite Head Post Office, beside Kala Mandir (Saree Shop), Gaya 823001 | 823001 | 8405024224 | 10:30–21:00 | Open |
| 14 | Bhagalpur | Bihar | D N Singh Road, Bazaar, in front of Shreyash Market, opposite Reliance Trends, Sujaganj, Bhagalpur 812002 | 812002 | 7369011008 | 10:30–21:00 | Open |
| 15 | Guwahati | Assam | Opposite Apollo Hospital, near Taco Bell Restaurant, Christian Basti, Guwahati 781005 | 781005 | 9144484288 (source typo "+9191444 84288") | 10:30–21:00 | Open |
| 16 | Raigarh | Chhattisgarh | Grand Mall, Gauri Shankar Mandir Rd, Chowk, Raigarh 496001 | 496001 | 9009499811 | 11:00–21:00 | Open |
| 17 | Bhubaneswar | Odisha | 41/A, Kanan Vihar, Plot no. MIG-202, Near KIIT Square, Patia, Ward 03, Bhubaneswar 751024 | 751024 | 9151900561 | 10:30–21:00 | Open |
| 18 | Kanpur | Uttar Pradesh | 24/71 Birhana Road, Laxman Bhawan, Kanpur 208001 | 208001 | 9151900564 | 10:30–21:00 | Open |
| 19 | Delhi – Pitampura | Delhi | Pillar No-348, Shop no-7, near Metro Station Kohat Enclave, Pitampura, Delhi 110033 | 110033 | 9899190721 | 10:30–21:00 | Open |
| 20 | Hazaribagh | Jharkhand | Panch Mandir, Chowk, Hazaribagh 825301 | 825301 | 9062620999 | 10:30–21:00 | [CONFIRM] listed with full details on /store/ but called "upcoming" on Home and About |
| 21 | Dhanbad – Bank More | Jharkhand | 2nd Floor, Shop No 35, 36 and 37A, Centre Point, Rajendra Market, Katras Road, Canara Bank, Bank More, Dhanbad 826001 | 826001 | 8893206263 | 10:30–21:00 | [CONFIRM] same status conflict as Hazaribagh |
| – | Barrackpore | West Bengal | no address yet | – | – | – | Upcoming |

- Per-store page slugs on the source site (reuse for SEO redirects if needed): `best-silver-showroom-in-<city>` pattern, e.g. `kankurgachi`, `kolkata-bhowanipore`, `kolkata-newtown`, `durgapur`, `siliguri`, `deoghar`, `ranchi` (`silver-shop-in-lalpur-ranchi`), `delhi-pitampura`, `dhanbad`, `burdwan`, `purulia`, `bokaro`, `raigarh`, `bhagalpur`, `bhubaneswar`, `kanpur`, `hazaribagh`; `best-silver-shop-in-asansol`, `-gaya`, `-dhanbad-bank-more`; `best-silver-showroom-at-guwahati`.
- Maps: the source embeds a Google Map query "Shyam Sundar Chandiwala Durgapur". For each store use a Google Maps link-out (`https://www.google.com/maps/search/?api=1&query=<encoded name + address>`). No API key needed.

## 6. Products and collections (showcase only)

### Top-level categories (from source navigation)

| Category | Sub-categories |
| :--- | :--- |
| Jewellery | Bangle, Ladies Ring, Earrings (Bali, Jhumka, Tops), Necklace (Cheek, Choker, Sita Haar) |
| Men's Collection | Bracelet, Chain, Kara |
| Gift Items | Gold Touch, Photo Frame, Wood |
| Utensils | Antique Glass, Dinner Set, Katarina, Plain Glass |

- Home-page collection tiles: Necklace · Utensils · Men's Collection · Silver Bangles · Earrings · Gold Touch Necklace · Silver Anklet (Payal) · Silver Divine Collections · Sindur Kouto · Silver Pola · Silver Mangtika · Silver Gift Items
- New arrivals: Silver Lotkaan · Exclusive Silver Earrings · Silver Bangles · Silver Artifacts
- Silver Idols: Krishna Ji · Shiv Parivar · Mata Ji · Lakshmi Ganesh · Ram Darbar · Solid Murti
- Gifting and more: bridal gifting, silver clutch/purse, candles, silver gift items
- Shop by gender: Men · Women · Kids
- Quick category icons (hexagon grid): Silver Idols · Silver Crown · Silver Lamp · Silver Purse · Silver Watch · Silver Bangles · Gudi Lattaie [CONFIRM spelling]
- Showcase rule: no prices, no cart. Each product card has a name, image and an "Enquire on WhatsApp" button prefilled with the product name. Real product names, SKUs and weights are not available, so use the collection photos as category/lookbook imagery. Do not invent product names, weights or prices.

## 7. Services and trust points (as listed on the source)

- Services: Jewellery Care tips · Advance Booking Plan ("guaranteed savings") · Store Appointment · Old Silver exchange ("right value after testing") · Exchange from any showroom
- Trust badges on the home page: 92.5 Silver · Hallmark · 100% Certified · 15-Day Exchange/Returns · 1 Year Warranty · 1 Year Free Repairing · Trendy designs, quick stock flow · Endless variety
- [CONFIRM] before showing as promises (these come from image filenames/alt text, not readable copy): Free shipping PAN India, Cash on Delivery, Worldwide shipping, "Handcrafted in Jaipur", 7-day returns (conflicts with 15-day). A showcase site should not promise shipping or COD unless the client confirms.
- Reviews: only one real-looking review exists: "Exceptional designs and unbeatable purity. I bought a silver pooja thali and was amazed by the quality. Their staff is very courteous and knowledgeable too!" — Ajay Mehta, Gaya. The rest on the source are repeated placeholder text ("Arlene McCoy, Co Founder"). Do NOT use them. Use the one real review and leave a data-driven slot for more.
- Seasonal banners seen on the source: "Dhanteras 2026" (`2026/10/WhatsApp-Image-2026-10-30-at-18.37.46.jpeg`). Seasonal content must be easy to swap via `src/data/campaigns.json`.

## 8. Site map

- Home (the showpiece, see 9)
- Collections (`/collections`) → one page per category (Jewellery, Men's, Gift Items, Utensils, Silver Idols) with a masonry gallery and enquiry buttons
- Showrooms (`/showrooms`) → searchable store finder (by state/city) + 21 store cards; per-store detail pages `/showrooms/<slug>`
- About (`/about`) → story, mission, vision, founders, team, presence map, "Download Profile"
- Video (`/video`) → brand film (YouTube embed, lazy-loaded)
- Services (section/page) → Jewellery Care, Advance Booking, Store Appointment, Old Silver exchange
- Contact (`/contact`) → call, WhatsApp, email, enquiry form (opens WhatsApp/mailto)
- Legal → Privacy Policy, Terms & Conditions, Return & Refund (link to the existing pages on the main site for v1: `/privacy-policy/`, `/terms-conditions/`, `/return-refund/`)
- Global elements: announcement bar · transparent→solid sticky header · mega-menu with image panels · floating WhatsApp button · footer (quick links, categories, policies, help desk, socials) · cookie-free (no tracking in v1)

## 9. Home page blueprint (mapped to the Swarovski reference)

| # | Section | Content | Motion |
| :--- | :--- | :--- | :--- |
| 0 | Announcement bar | Seasonal line, e.g. "Advance Booking: guaranteed savings" | Slow crossfade between messages |
| 1 | Header | Logo, nav, search icon, WhatsApp icon | Transparent over hero → solid on scroll; hide on scroll down, show on scroll up |
| 2 | Full-screen hero | Looping muted video (or 3-image crossfade if no video) + H1 "The Shine of Purity" + sub "A Legacy of Silver. A Tradition of Trust." + CTAs | Headline words rise in; slow Ken Burns on media; scroll-cue |
| 3 | Heritage statement | Big serif statement: "A trusted name in silver" + short paragraph | Line-by-line text reveal on scroll |
| 4 | Shop by category | 12 collection tiles | Staggered fade-up; image zoom + label slide on hover; horizontal scroll-snap on mobile |
| 5 | Editorial blocks ×3 | New Arrivals · Bridal & Gifting · Silver Idols (alternating image/text, label + heading + copy + 2 buttons) | Parallax image, text slides in from opposite side |
| 6 | Shop by gender | Women / Men / Kids large tiles | Hover split-reveal |
| 7 | Why SSC | Purity · Hallmark · Trending · Friendly support · Guarantee · Flexibility + 4 promises (exchange, warranty, certified, free repair) | Counter/icon draw-in |
| 8 | Brand film | Poster + play → YouTube lightbox | Cursor "Play" bubble |
| 9 | Showrooms | "21 showrooms across 8 states" [verify count at launch] + state chips + map-style list | Chips filter list with FLIP animation |
| 10 | Services strip | Jewellery Care · Advance Booking · Store Appointment | Card tilt on hover |
| 11 | Testimonial | The one real review + slot for more | Slow fade carousel |
| 12 | Final CTA | "Visit your nearest showroom" + WhatsApp | Magnetic button |
| 13 | Footer | Help desk, links, socials, © | none |

Swarovski features being emulated: video hero with overlaid headline; mega-menu with image panels; tile row; alternating editorial blocks; heritage statement; sticky header; sign-up/appointment prompts.
Not copied: any Swarovski image, text, icon, brand name or layout pixel-for-pixel.

## 10. Motion and interaction spec

- Stack: GSAP + ScrollTrigger (animation), Lenis (smooth scroll). Pin exact versions. Load via the bundler, not random CDNs.
- One easing curve for the site: `power3.out` / `cubic-bezier(0.22, 1, 0.36, 1)`. Durations 0.6–1.2 s. Stagger 0.06–0.12 s.
- Scroll reveals: translateY 32–40 px + opacity, trigger at 85% viewport, `once: true`.
- Page transitions: soft fade + slight upward slide (≤ 400 ms). Never block navigation.
- Hover: image scale 1.04–1.06 over 0.8 s; underline-draw on links; buttons with a subtle fill-sweep.
- Hero video: muted autoplay loop playsinline, poster image, `preload="metadata"`, no audio track, ≤ 6 MB, paused when off-screen.
- Must respect `prefers-reduced-motion`: disable parallax, Lenis and reveals; keep content visible.
- Mobile: reduce parallax, no cursor effects, no heavy video (serve poster or 720p).
- Never animate layout properties (use transform/opacity). No animation may cause layout shift (CLS < 0.1).

## 11. Technical requirements

- Stack (default): Astro or Next.js (static export) + TypeScript-light + vanilla CSS variables (or Tailwind) + GSAP/Lenis. If unsure, choose Astro for speed and SEO.
- Data-driven: `stores.json`, `collections.json`, `campaigns.json`, `site.json` (phones, socials, hours). No hard-coded business data inside components.
- Images: all assets in `/public/assets/`, converted to AVIF/WebP with srcset, explicit width/height, `loading="lazy"` except hero. Keep source filenames in a manifest.
- Performance targets: Lighthouse mobile ≥ 90 (Performance), ≥ 95 (Accessibility, SEO, Best Practices). LCP < 2.5 s on 4G.
- Accessibility: semantic landmarks, visible focus, alt text on every image, 4.5:1 contrast, keyboard-operable mega-menu, skip link.
- SEO: unique title/description per page; LocalBusiness/JewelryStore JSON-LD per showroom (name, address, phone, hours); Organization JSON-LD; Open Graph image (`SSC-logo-01-scaled.png`); `sitemap.xml`; `robots.txt`. Target local intent such as "silver shop in <city>".
- Forms: no backend in v1. Enquiry form builds a `wa.me` link (prefilled message) or `mailto:`.
- Privacy: no analytics or tracking scripts in v1; no cookies.
- Hosting: Firebase Hosting / Netlify / Vercel (static).

### Suggested folder structure

```text
/
├─ PROJECT.md
├─ public/assets/{logo,hero,collections,idols,team,icons}/
├─ src/
│  ├─ data/{stores,collections,campaigns,site}.json
│  ├─ components/ (Header, MegaMenu, Hero, CategoryTiles, Editorial, StoreFinder, Footer, WhatsAppFab…)
│  ├─ pages/ (index, collections/*, showrooms/*, about, video, contact)
│  └─ styles/ (tokens.css, base.css, motion.css)
└─ scripts/ (image optimisation, asset download)
```

## 12. Asset manifest (source URLs; base `https://shyamsundarchandiwala.com/wp-content/uploads/`)

Download once into `/public/assets/` after the client confirms usage rights. Do not hotlink.

- Hero/banners: `2026/10/WhatsApp-Image-2026-10-30-at-18.37.46.jpeg` (Dhanteras) · `2026/06/sILVER-jEWELLERY.jpeg` · `2026/07/WhatsApp-Image-2026-07-25-at-10.51.17.webp` · `2025/09/Diamond-_Banner.avif` · `2026/09/01a.webp` · `2026/09/01.webp`
- Category tiles (`2026/10/`): `Silver-Necklaces-1.webp`, `Utensils.webp`, `Silver-Mens-Collections.webp`, `Silver-Bangles-2.webp`, `Silver-Eaarings-1.webp`, `PAYAL.webp`, `Silver-Devine-Collecions.webp`, `Sindoor-Kouto.webp`, `Silver-Pola.webp`, `mangtika.webp`, `Silver-Gift-Items.webp`
- Latest/new arrivals (`2026/10/`): `Band-Chokar.webp`, `Best-Silver-in-India.webp`, `Silver-Eaarings.webp`, `Silver-Necklaces.webp`, `silver-Payel.webp`, `Silver-Lotkaan.webp`, `Exclusive-Eaarings.webp`, `Silver-Bangles-1.webp`, `Silver-Artifacts.webp`
- Idols (`2025/06/`): `idol1.jpg` (Shiv Parivar), `idol2.jpg` (Lakshmi Ganesh), `idol3.jpg` (Mata Ji), `idol4.jpg` (Ram Darbar), `idol5.jpg` (Krishna Ji), `idol6.jpg` (Solid Murti)
- Gifting/gender (`2025/06–07`): `bridal2.png`, `bridal3.png`, `candle.png`, `GIFTING-MORE5.png`, `2025/07/money_bag.jpg`, `2025/07/giftmore_bag.jpg`, `2025/07/Mens-Collection.jpg`, `DSC00805.png` (Kids), `Womens-Collection.png`
- Trust/service icons (`2025/06`): `92.5_Silver-01.avif`, `Free_shipping_PAN_India_with_Asterisk-01.webp`, `Handcrafted_in_Jaipur-01.webp`, `7_days_Return_and_Exchanges-01.webp`, `Frame-16-1.png`, `Frame-16-1-1.png`, `Frame-16-2.png`, `Frame-16-3.png`, `Group_11866.png`, `Group_11949.png`, `Group_11867.png`
- Founders/team: see section 3.
- OG image (Sita Kalyanam): `2025/06/Sita-Kalyanam.png`

Image quality notes for the agent: several source images are screenshots or small PNGs. Flag any asset under 1200 px wide for hero/editorial use and ask for a higher-resolution original. Don't upscale with AI.

## 13. Open questions for the client (answer before launch)

1. Confirm the 7 [CONFIRM] items: pincodes (Burdwan, Bokaro), Hazaribagh/Dhanbad Bank More status, founder experience claim, "100,000 designs", shipping/COD/return claims, Shilpa's title, "Gudi Lattaie" spelling.
2. Is it OK to show team members' names and photos publicly?
3. Do you have a brand film file (MP4) for the hero, or only the YouTube video?
4. Should "Shop" buttons link to the existing e-commerce site, or only to WhatsApp?
5. Does each store have its own WhatsApp, or should enquiries all route to the main number +91 86532 81818?
6. Final brand colours and fonts (the current palette is a proposal).

## 14. Definition of done

- [ ] All 21 showrooms render from `stores.json` with working call, WhatsApp and map buttons
- [ ] Every [CONFIRM] item is either resolved or hidden
- [ ] No placeholder reviews, no lorem ipsum, no Swarovski assets or text
- [ ] Verified in browser at 390, 768, 1280 and 1920 px with screenshots
- [ ] Lighthouse mobile ≥ 90 performance, ≥ 95 a11y/SEO
- [ ] `prefers-reduced-motion` tested
- [ ] `sitemap`, `robots`, JSON-LD and OG tags in place
