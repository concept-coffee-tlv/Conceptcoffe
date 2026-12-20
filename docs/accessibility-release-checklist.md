# Accessibility statement — pre-publication checklist

Review date: 20 December 2026. **Do not merge or deploy to production until the outstanding checks are completed and the new studio opens.** This is a practical readiness record, not a legal opinion or certificate of conformity.

## Legal and content review

- [x] Both Hebrew and English statements use plain language and provide an accessibility contact with working-format phone, email and WhatsApp links; the business does not employ 25 people and has no appointed statutory coordinator.
- [x] Describe actual adjustments, target Israeli Standard 5568 AA, scope/limits of the November sampled Chrome/keyboard tests, and unverified third-party content. Do not declare full AA conformity.
- [x] Offer an alternative booking route; the booking widget now always displays a direct link and accessibility assistance link ahead of the iframe, even when the widget is working.
- [x] Provide a conspicuous, underlined footer link on both languages and a link in the FAQ. The locale-aware SEO metadata and sitemap include the statement.
- [x] Describe the owner-confirmed ground-level, step-free entrance, wheelchair circulation and non-wheelchair-accessible restroom.
- [ ] Verify precise clear door opening width (door fully open, measure narrowest clear passage). Check the route from the pavement and door hardware, including any threshold, slope, and maneuvering space. The 80 cm general clear-width requirement in SI 1918 part 3.1 is a useful check, not a determination of which building rules apply.
- [ ] Record public accessible parking locations and the accessible walking/wheeling route from public transport to the teaching area, including curb conditions. Do not publish guessed addresses or distances.
- [ ] Verify accessible seating/teaching surface, service-animal arrangements, hearing-assistance equipment (or lack thereof), safe evacuation/assistance, and any alternative accessible restroom arrangement.
- [ ] Verify how the current building and premises are classified, construction permit date, exact regulated floor area, and applicability of any physical accessibility exemptions. Do not assume that the small studio size excuses an inaccessible toilet; exemptions for existing buildings have classification- and area-specific conditions. Retain documentation of any applicable exemption.
- [ ] Confirm the public contact details and ability to provide prompt alternatives in practice. A reported internet accessibility deviation should be addressed in a reasonable time, no later than 60 days after qualifying notice under Regulation 35A(d); alternative access should be provided as soon as possible. Track requests, dates, actions, responses, temporary outages, and updates to the statement.
- [ ] Confirm the new location is open on publication day. This draft changes the central address to Nahalat Binyamin 90 for the site/footer/map and structured data. Coordinate the actual Google Business Profile, map pin, Monkeybook booking and confirmation addresses, About/visitor copy, and other business listings with the move.
- [ ] Update the statement's date when the final content is published. Revisit after website/booking changes or new accessibility arrangements.

## Verification evidence and test plan

- Prior repository report from 22 Nov 2026: selected home and tasting pages in both languages, English visitor and Hebrew group pages (desktop/mobile Chrome), reported no axe WCAG 2.1 A/AA violations on the selected samples; keyboard skip, language switch, mobile menu Escape, FAQ, reduced motion, carousel and booking anchors passed. This was a sampled automated/keyboard check, not full formal conformity testing. See [SEO implementation report](seo-implementation-report.md).
- On 20 Dec 2026, live English homepage: first Tab focused the main-content skip link; Enter focused the main element. Keyboard-operated language menu switched to Hebrew; rendered documents had correct en/ltr and he/rtl attributes, localized page heading, skip label and map-frame title. No missing alt attributes among loaded images on either homepage. This does not verify accuracy of all image descriptions.
- The original accessibility draft commit received a successful Vercel preview build and feedback check; the preview was protected by Vercel authentication, so its rendered page was not independently inspected in that session.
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
