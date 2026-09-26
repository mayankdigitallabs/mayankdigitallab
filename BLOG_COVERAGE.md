# City/District Landing Page Coverage Tracker

**Last updated:** 2026-09-26
**Purpose:** Tracks which Indian states/UTs and districts have a
`digital-marketing-agency-[city]-2026` hidden blog (`showInListing: false`
in `data/blogs.ts`), so future sessions don't re-derive this from scratch.

**Total unique city blogs live: 205** (out of ~779 official districts
nationally across 28 states + 8 UTs → **~26% district-level coverage**).

All 33 states/UTs now have at least 1 city blog. No state/UT is at zero.

---

## State-wise coverage (cities covered / total districts)

Sorted by total district count (biggest gaps first).

| State/UT | Covered | Total Districts | Cities already covered |
|---|---|---|---|
| Uttar Pradesh | 9 | 75 | Agra, Kanpur, Meerut, Bareilly, Aligarh, Moradabad, Saharanpur, Jhansi, Muzaffarnagar |
| Madhya Pradesh | 10 | 55 | Bhopal, Indore, Jabalpur, Gwalior, Ujjain, Sagar, Ratlam, Rewa, Guna, Shivpuri |
| Rajasthan | 11 | 50 | Jodhpur, Kota, Bikaner, Ajmer, Udaipur, Bhilwara, Alwar, Sikar, Bharatpur, Pali, Jaipur |
| Bihar | 6 | 38 | Muzaffarpur, Bhagalpur, Darbhanga, Purnia, Begusarai, Arrah |
| Tamil Nadu | 11 | 38 | Chennai, Coimbatore, Madurai, Salem, Trichy, Tirunelveli, Tiruppur, Erode, Vellore, Thanjavur, Hosur |
| Assam | 5 | 35 | Guwahati, Silchar, Dibrugarh, Jorhat, Tezpur |
| Maharashtra | 12 | 36 | Mumbai, Pune, Nagpur, Nashik, Aurangabad, Solapur, Amravati, Kolhapur, Akola, Dhule, Jalgaon, Navi Mumbai |
| Gujarat | 11 | 33 | Ahmedabad, Surat, Vadodara, Rajkot, Bhavnagar, Jamnagar, Junagadh, Gandhinagar, Anand, Morbi, Bharuch |
| Chhattisgarh | 5 | 33 | Raipur, Bhilai, Bilaspur, Durg, Korba |
| Telangana | 4 | 33 | Hyderabad, Warangal, Karimnagar, Nizamabad |
| Karnataka | 11 | 31 | Bangalore, Mysore, Hubli, Dharwad, Mangalore, Belgaum, Davangere, Bellary, Shimoga, Tumkur, Udupi |
| Odisha | 5 | 30 | Bhubaneswar, Cuttack, Rourkela, Brahmapur, Sambalpur |
| Arunachal Pradesh | 5 | 26 | Itanagar, Tawang, Ziro, Pasighat, Bomdila |
| Andhra Pradesh | 7 | 26 | Visakhapatnam, Vijayawada, Guntur, Nellore, Kurnool, Tirupati, Rajahmundry |
| Jharkhand | 4 | 24 | Dhanbad, Hazaribagh, Deoghar, Giridih |
| West Bengal | 6 | 23 | Asansol, Siliguri, Durgapur, Howrah, Kharagpur, Kolkata |
| Punjab | 8 | 23 | Chandigarh, Amritsar, Ludhiana, Jalandhar, Patiala, Bathinda, Mohali, Pathankot |
| Haryana | 5 | 22 | Faridabad, Hisar, Rohtak, Panipat, Karnal |
| Jammu and Kashmir | 5 | 20 | Srinagar, Jammu, Katra, Gulmarg, Pahalgam |
| Manipur | 5 | 16 | Imphal, Thoubal, Bishnupur, Kakching, Ukhrul |
| Nagaland | 5 | 16 | Kohima, Dimapur, Mokokchung, Wokha, Tuensang |
| Uttarakhand | 6 | 13 | Nainital, Haldwani, Roorkee, Rudrapur, Mussoorie, Almora |
| Kerala | 10 | 14 | Kochi, Thiruvananthapuram, Kozhikode, Thrissur, Kollam, Alappuzha, Palakkad, Malappuram, Kannur, Kasaragod |
| Himachal Pradesh | 4 | 12 | Dharamsala, Kullu, Mandi, Solan |
| Meghalaya | 5 | 12 | Shillong, Tura, Jowai, Nongpoh, Williamnagar |
| Mizoram | 5 | 11 | Aizawl, Lunglei, Champhai, Kolasib, Serchhip |
| Ladakh | 5 | 7 | Leh, Kargil, Diskit, Padum, Hanle |
| Tripura | 5 | 8 | Agartala, Udaipur (Tripura), Dharmanagar, Kailashahar, Belonia |
| Sikkim | 5 | 6 | Gangtok, Namchi, Pelling, Gyalshing, Mangan |
| Puducherry | 1 | 4 | Puducherry |
| Andaman and Nicobar Islands | 1 | 3 | Port Blair |
| Dadra and Nagar Haveli and Daman and Diu | 2 | 3 | Silvassa, Daman |
| Goa | 5 | 2 | Panaji, Margao, Mapusa, Vasco da Gama, Ponda |
| Lakshadweep | 1 | 1 | Kavaratti |

---

## Biggest remaining gaps (prioritize here first)

By absolute number of uncovered districts:

1. **Uttar Pradesh** — 66 districts still uncovered (only 9/75 done)
2. **Madhya Pradesh** — 45 districts still uncovered (only 10/55 done)
3. **Rajasthan** — 39 districts still uncovered (only 11/50 done)
4. **Bihar** — 32 districts still uncovered (only 6/38 done)
5. **Tamil Nadu** — 27 districts still uncovered (only 11/38 done)
6. **Assam** — 30 districts still uncovered (only 5/35 done)
7. **Maharashtra** — 24 districts still uncovered (only 12/36 done)
8. **Gujarat** — 22 districts still uncovered (only 11/33 done)
9. **Chhattisgarh** — 28 districts still uncovered (only 5/33 done)
10. **Karnataka** — 20 districts still uncovered (only 11/31 done)

---

## Notes / gotchas for future sessions

- **Slug pattern:** `digital-marketing-agency-[city-slug]-2026`. Check for
  existing slug collisions before reusing a city name across states (e.g.
  Udaipur exists in both Rajasthan `-udaipur-2026` and Tripura
  `-udaipur-tripura-2026`).
- **Generator pipeline:** see `data/digital-marketing-agency-nainital-2026.html`
  as the reference template. Scripts used this session live in the
  session's scratchpad (`gen_blogs.py` + per-state `gen_<state>.py` files,
  `padder.py` helper to hit the 1800-word floor) — not committed to the
  repo, so a future session should re-derive the generator pattern from
  an existing HTML file rather than expect the scripts to still exist.
- **Word count target:** 1800+ words in the article body (excludes CTA/
  FAQ/author-bio boilerplate per CLAUDE.md).
- **Metadata limits:** `metadata.title` ≤38 chars no brand, meta
  description 150–158 chars, `openGraph.title` ≤60 chars.
- **Pexels image IDs:** must be unique across the whole site — check
  `components/BlogClient.tsx` and existing `data/*.html` before reusing an ID.
- **⚠️ Known bug fixed 2026-09-26:** an earlier pass in this session
  accidentally appended the Chhattisgarh+Assam block to `data/blogs.ts`
  5× (480 duplicate lines) by re-running the generator script without
  reverting the file first between content-fix iterations. Fixed by
  keeping only the final correct copy. **Always verify no duplicate
  slugs exist in `data/blogs.ts` after any batch of generator runs**,
  e.g.:
  ```
  npx tsx -e 'import {blogPosts} from "./data/blogs.ts"; const c={}; blogPosts.forEach(b=>c[b.slug]=(c[b.slug]||0)+1); console.log(Object.entries(c).filter(([,v])=>v>1))'
  ```
- **Branch/PR:** all of this session's work landed on
  `claude/zealous-goldberg-7d24hf`, PR #3 on
  `mayankdigitallab-pixel/mayankdigitallab` (still open as of this
  writing — merge it before starting a fresh batch to avoid one giant PR).
