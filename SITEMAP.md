# Site Map — website-au-v2

Multi-page React-style prototype using hash-based routing inside `Atlantis University.html`. Each route maps to a component defined in one of the `pages-*.jsx` files. Bilingual (`lang` = `en` / `es`).

## URL structure

```
/                              → HomePage                 (pages-home.jsx)
/schools                       → SchoolsIndex             (pages-schools.jsx)
/schools/<id>                  → SchoolPage               (pages-schools.jsx)
/programs                      → ProgramsIndex            (pages-programs.jsx)
/programs/<slug>               → ProgramPage              (pages-programs.jsx)
/language-institute            → LanguageInstitute        (pages-misc.jsx)

/admissions                    → AdmissionsPage           (pages-misc.jsx)
/admissions/apply              → ApplyPage                (pages-international.jsx)
/financial-aid                 → FinancialAid             (pages-misc.jsx)
/tuition                       → Tuition                  (pages-misc.jsx)

/international                 → IntlPage                 (pages-international.jsx)
/international/visa-guide      → VisaGuide                (pages-international.jsx)
/international/opt-cpt         → OptCpt                   (pages-international.jsx)
/international/tuition-payment → TuitionPayment           (pages-international.jsx)
/international/housing         → Housing                  (pages-international.jsx)
/international/student-life    → StudentLife              (pages-international.jsx)
/international/apply           → ApplyPage (intl=true)    (pages-international.jsx)

/miami                         → WhyMiami                 (pages-miami.jsx)
/miami/why-miami               → WhyMiami                 (pages-miami.jsx)
/miami/tech-ecosystem          → TechEcosystem            (pages-miami.jsx)
/miami/partnerships            → Partnerships             (pages-miami.jsx)
/miami/neighborhoods           → Neighborhoods            (pages-miami.jsx)

/campus-life                   → CampusLife               (pages-misc.jsx)
/campus-life/athletics         → Athletics                (pages-misc.jsx)
/campus-life/events            → Events                   (pages-misc.jsx)
/campus-life/gallery           → Gallery                  (pages-misc.jsx)

/blog                          → BlogPage                 (pages-misc.jsx)
/blog/<slug>                   → BlogPost                 (pages-misc.jsx)

/about                         → AboutPage                (pages-misc.jsx)
/about/leadership              → Leadership               (pages-misc.jsx)
/about/outcomes                → Outcomes                 (pages-misc.jsx)

*                              → 404
```

## Primary navigation (Header in chrome.jsx)

Brand · Programs (mega) · Admissions · Tuition · Why Atlantis · Study · Careers · International · Search · Apply now.

## File map

| File | Role |
|---|---|
| `Atlantis University.html` | Entry point + router |
| `chrome.jsx` | Header, Footer, breadcrumbs, PageHero, CTA bands, photo helpers |
| `pages-home.jsx` | Home |
| `pages-programs.jsx` | Programs index + dynamic program detail |
| `pages-schools.jsx` | Schools index + dynamic school detail |
| `pages-international.jsx` | International hub + sub-pages + Apply form |
| `pages-miami.jsx` | Miami location hub + sub-pages |
| `pages-misc.jsx` | Admissions, Financial aid, Tuition, Campus life (+ subs), Blog (+ posts), About (+ subs), Language Institute |
| `partner-logos.jsx` | Inline SVG partner logos |
| `tweaks-panel.jsx` | Dev-only design tokens panel |
| `data.jsx` | SCHOOLS, PROGRAMS, FACULTY, POSTS, NEIGHBORHOODS, PARTNERS |
| `app.css`, `colors_and_type.css` | Global styles |

## Assets

- `assets/photos/` — 10 photo files (graduation, classroom, VR, building, etc.)
- `assets/logo_horizontal.webp`, `logo_mark.webp`, `logo_white.webp`
- `fonts/` — OpenSans + Oswald variable fonts

## i18n

Each component accepts `lang` (`en` | `es`) and uses a `t(en, es)` helper for translated strings. EN · ES toggle in header.
