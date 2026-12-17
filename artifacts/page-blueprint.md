# Blueprint: aavjoo.in/templates/gaurishankar (phone preview only)

Reference structure
- Template page: pink card (#f8eef1, radius 36px, p 24/40) -> phone 260px (<sm) / 300px (>=sm), aspect 9/19.2,
  body #141010, padding 3.2%, radius 14%/6.6%, screen radius 11%/5.2%, island 30%x3.4% at top 1.6%,
  3 side buttons (#2a2421), shadow 0 40px 80px -30px rgba(40,15,5,.55) + inset 1.5px #3a3330.
  Caption: pulsing red dot (#e5484d) + "Live demo. Tap to open, then scroll inside the phone." 13px, #6b6b6b.
- Screen content is an iframe of /i/rudra-weds-gauri (Next.js page). Everything sized in cqw (container query width of main, max 480px).
- Scroll container locked (overflow hidden) until cover tapped.

Order inside invitation
0. Cover (tap to open): shiv-sky.jpg bg, petals fall, hand slides from left, foot from top-right, glow,
   "Written by destiny, blessed by Mahadev" (Cinzel), "Rudra & Gauri" (Great Vibes), pill "Tap anywhere to open".
1. Fixed sticky bg: shiv-sky.jpg + radial white wash (#f3dce4 base).
2. Hero, section height 210 screens, sticky 100 screens: shiv-kailash.jpg (scales 1->1.8 over ~1014px at 973px screen,
   origin 50% 66%), text block (Sanskrit shloka, Ganesha line, invite label, Rudra & Gauri, date, place) drifts up 40%,
   sticky fades 1->0 between scroll 707..1048px (at 973 screen height). Petals falling, cloud gradient at bottom.
3. Families: Om, "The Mishra & Pandey families", request text, divider (diya icon), Rudra Mishra / with / Gauri Pandey.
4. Divider.
5. Save the date: label, heading, divider, scratch card (gold canvas) w/ Thursday 18 February . 2027 Varanasi, "Tap here to reveal instead".
6. Countdown: Days/Hours/Minutes/Seconds boxes, date line.
7. Celebrations: 4 flower-shaped cards (shiv-card.webp, 774x1442, 78cqw wide): Haldi, Sangeet, Wedding, Reception; Directions + Save date buttons.
8. Our moments: snap carousel of 4 rotated polaroids (m1-m4.jpg), dots, lightbox.
9. RSVP form -> WhatsApp.
10. Closing: arched frame (sky + hand + foot), divider, "Har Har Mahadev...", Rudra & Gauri, #RudraKiGauri, "Crafted with love by Aavjoo".
11. Overlay UI: "Scroll to see more" pill (bottom center), music button 44px bottom-right (audio: piya-ghar-aavenge.mp3).

Tokens: root bg #fbf4f1, text #36101c, accent #9a1d45, gold #b8862f, #6c4a0c, #741225, #55303b.
Fonts: Great Vibes (script), Cormorant Garamond (serif), Cinzel (labels), Tiro Devanagari Hindi (deva), Parisienne ("with"). Page: Geist.
