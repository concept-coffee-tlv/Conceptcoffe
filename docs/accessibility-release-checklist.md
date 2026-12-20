# Accessibility statement — pre-publication checklist

Review date: 20 December 2026. **Do not merge or deploy to production until the outstanding checks are completed and the new studio opens.** This is a practical readiness record, not a legal opinion or certificate of conformity.

## Legal and content review

- [x] Both Hebrew and English statements use plain language and provide an accessibility contact with working-format phone, email and WhatsApp links; the business does not employ 25 people and has no appointed statutory coordinator.
- [x] Describe actual adjustments, target Israeli Standard 5568 AA, scope/limits of the November sampled Chrome/keyboard tests, and unverified third-party content. Do not declare full AA conformity.
- [x] Offer an alternative booking route; the booking widget now always displays a direct link and accessibility assistance link ahead of the iframe, even when the widget is working.
- [x] Provide a conspicuous, underlined footer link on both languages and a link in the FAQ; the new header accessibility settings dialog also links to the statement. The locale-aware SEO metadata and sitemap include the statement.
- [x] Describe the owner-confirmed ground-level, step-free entrance and route to the teaching area, wheelchair circulation, non-wheelchair-accessible restroom, public parking only, service animals welcome and seated/adapted workshop participation. The owner confirmed no dedicated hearing-assistance arrangements or equipment; no nearby accessible restroom is known.
- [ ] Verify precise clear door opening width (door fully open, measure narrowest clear passage). Check the route from the pavement and door hardware, including any threshold, slope, and maneuvering space. The 80 cm general clear-width requirement in SI 1918 part 3.1 is a useful check, not a determination of which building rules apply. The statement explicitly identifies 80 cm as a benchmark, not a measurement of the actual entrance.
- [ ] Record public accessible parking locations and the accessible walking/wheeling route from public transport to the teaching area, including curb conditions. Do not publish guessed addresses or distances.
- [x] Owner confirmed seated participation and adjusted teaching formats, service animals welcome, and clear ground-floor access to teaching area. No dedicated accessible parking; public parking only. No hearing-assistance equipment or arrangements are provided; no alternative accessible restroom is known.
- [ ] Check actual accessible teaching surface dimensions, applicable hearing-assistance requirements and appropriate adjustments, evacuation/assistance arrangements and any confirmed accessible restroom alternative.
- [ ] Verify how the current building and premises are classified, construction permit date, exact regulated floor area, and applicability of any physical accessibility exemptions. Do not assume that the small studio size excuses an inaccessible toilet; exemptions for existing buildings have classification- and area-specific conditions. Retain documentation of any applicable exemption.
- [ ] Confirm the public contact details and ability to provide prompt alternatives in practice. A reported internet accessibility deviation should be addressed in a reasonable time, no later than 60 days after qualifying notice under Regulation 35A(d); alternative access should be provided as soon as possible. Track requests, dates, actions, responses, temporary outages, and updates to the statement.
- [ ] Confirm the new location is open on publication day. This draft changes the central address to Nahalat Binyamin 90 for the site/footer/map and structured data. Coordinate the actual Google Business Profile, map pin, Monkeybook booking and confirmation addresses, About/visitor copy, and other business listings with the move.
- [ ] Update the statement's date when the final content is published. Revisit after website/booking changes or new accessibility arrangements.

## Coffee Organization benchmark: first-party display preferences

- [x] Added a bilingual settings dialog in the shared header: text size, light/dark high contrast, grayscale media, increased text spacing, readable font, underlined links, reduced motion, large arrow cursor, pointer reading guide, reset, and local preference storage. No dependency on an overlay provider; screen-reader support must come from the underlying website.
- [x] Removed automatic looping playback from corporate and community videos; use native playback controls. Homepage background playback also responds to the site motion preference. Verify media content itself for meaningful audio/visual information and alternatives, not just playback controls.
- [x] Added the settings instructions and optional diagnostic fields in both statements; clarified that the settings cannot modify third-party embeds. No assertion of full compliance or professional testing.
- [ ] Manually verify the header button, translated labels, native form controls, modal focus containment and focus return, Escape and logical RTL navigation; each display preference independently and in combination, reset, reload and locale changes; 150% text plus device zoom/reflow; contrast over photos and unusual color utilities; pointer guide and cursor with a mouse, no obstruction or trapping; and no autoplay or motion when the motion preference is enabled. Repeat with keyboard, touch, and screen readers. The visual preferences are not a substitute for the professional audit.

## Verification evidence and test plan

- Prior repository report from 22 Nov 2026: selected home and tasting pages in both languages, English visitor and Hebrew group pages (desktop/mobile Chrome), reported no axe WCAG 2.1 A/AA violations on the selected samples; keyboard skip, language switch, mobile menu Escape, FAQ, reduced motion, carousel and booking anchors passed. This was a sampled automated/keyboard check, not full formal conformity testing. See [SEO implementation report](seo-implementation-report.md).
- On 20 Dec 2026, live English homepage: first Tab focused the main-content skip link; Enter focused the main element. Keyboard-operated language menu switched to Hebrew; rendered documents had correct en/ltr and he/rtl attributes, localized page heading, skip label and map-frame title. No missing alt attributes among loaded images on either homepage. This does not verify accuracy of all image descriptions.
- The original accessibility draft commit received a successful Vercel preview build and feedback check; the preview was protected by Vercel authentication, so its rendered page was not independently inspected in that session.
- Edited TypeScript files passed a local TypeScript syntax/transpile validation and both translation JSON files parsed successfully. This is not a full build/type check.
- [ ] Verify the **latest** draft deployment/build after edits.
- [ ] Inspect both statement routes on desktop and mobile, including 200% zoom, 400% reflow, focus visibility, heading order, contrast, and contact links.
- [ ] Test all main templates and critical paths in both locales: home, all workshop details, booking/payment, blog and documents, corporate/group inquiry, community and policy; run axe or equivalent and address results. Manual checks must include keyboard traversal/focus, visible focus, zoom/reflow, form labels/error recovery and alternatives, reduced motion, meaningful image descriptions and media.
- [ ] Run actual screen reader tests (e.g., NVDA + Chrome/Firefox, VoiceOver + Safari) and current Chrome, Edge, Firefox, Safari where available. Test booking iframe independently, including accessible completed booking/payment in a provider test mode, without real customer payments. Document tested versions and known limitations. Automated results alone cannot establish conformance.
- [ ] Obtain a professional review by a qualified Israeli accessibility professional as appropriate to the physical and digital obligations before making any compliance certification.

## Official references

- [Commission guidance on accessibility statements](https://www.gov.il/he/pages/declaration_website_accessibility?chapterIndex=2)
- [Commission guidance on physical arrangements](https://www.gov.il/he/pages/declaration_website_accessibility?chapterIndex=3)
- [Commission guidance on internet exemptions](https://www.gov.il/he/pages/website_accessibility?chapterIndex=8)
- [Service Accessibility Regulations (2013)](https://www.gov.il/BlobFolder/guide/accommodating_service_providing_rules/he/sitedocs_service_acessibility_regulations.pdf)
- [Commission guidance on accessible toilets in existing buildings](https://www.gov.il/he/pages/accessible_elements_existing_public_building?chapterIndex=2)
- [Tel Aviv business accessibility requirements](https://www.tel-aviv.gov.il/Business/BusinessLicense/Pages/DemandsAccess.aspx)
- [Israeli Standard 1918 part 3.1](https://www.gov.il/BlobFolder/legalinfo/israeli_accessibility_standards/he/sitedocs_tekenyisraeli1918helek3.1.2023.pdf)

## Peer statement comparison (20 December 2026)

Benchmarked against published statements, not independent evidence of any peer's compliance.

- [Coffee Organization](https://coffeeorg.co/pages/%D7%94%D7%A6%D7%94%D7%A8%D7%AA-%D7%A0%D7%92%D7%99%D7%A9%D7%95%D7%AA): closest comparable studio. Its page states its own ground-floor wheelchair access, no dedicated accessible parking and no accessible toilet; describes browser and screen-reader testing, widget functions, a named contact, and optional troubleshooting details. We adopted the practical checklist structure and optional report details, added built-in display preferences covering the listed display adjustments, and improved playback controls. We cannot assert JAWS/NVDA testing without evidence. A widget is not a substitute for conformance.
- [Cafe Xoho](https://www.cafexoho.com/he/hebrew-accessibility-statement): useful details on wheelchair circulation, accessible furnishings, service animals, accessible facilities and parking. Our draft includes corresponding confirmed arrangements and openly discloses the unavailable restroom.
- [Coffee Culture Israel](https://coffeecultureisrael.co.il/%D7%94%D7%A6%D7%94%D7%A8%D7%AA-%D7%A0%D7%92%D7%99%D7%A9%D7%95%D7%AA/): explains keyboard operation, browser zoom, browser testing and specific implemented digital adjustments. Our draft now includes keyboard instructions, browser zoom and the actual scope of tests; broader browser and assistive technology tests are still outstanding.
- [Coffee Expert](https://coffeeexpert.co.il/%D7%94%D7%A6%D7%94%D7%A8%D7%AA-%D7%A0%D7%92%D7%99%D7%A9%D7%95%D7%AA/): notes event-side service accessibility. Our draft includes arrangements for off-site events tailored to venue and participant needs.
- Remaining gaps against official guidance: independently verify the clear door opening and approach/transport/parking route, available hearing and restroom alternatives, actual screen-reader testing across booking and other critical flows, and professional review of legal exemptions. Don't copy unsupported claims from peers.
