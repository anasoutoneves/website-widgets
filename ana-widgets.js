/* =====================================================================
   ANA SOUTO NEVES : website widgets
   1. contact form + symbol frog    <div class="asn-contact"></div>
   2. exhibition map                <div class="asn-map"></div>
   3. project network               <div class="asn-projects"></div>
   Edit only the SETTINGS block below.
   ===================================================================== */
(function () {
'use strict';
/* Only run for visitors on the real site. Cargo's editor saves whatever it finds on a page, so stay out of it completely. */
var HOSTS = /(^|\.)anasoutoneves\.com$/;
if (!window.ASN_PREVIEW) { var framed = true; try { framed = window.top !== window.self; } catch (e) {}
  if (framed || !HOSTS.test(location.hostname) || (window.__cargo_context__ && window.__cargo_context__ !== 'live') || document.querySelector('[data-adminview]') || [].some.call(document.scripts, function (q) { return !q.src && q.textContent.length < 9000 && /"is_editor"\s*:\s*true/.test(q.textContent); })) return; }
if (window.__asnWidgets) return; window.__asnWidgets = true;

/* ============================ SETTINGS ============================ */
var FORM_KEY = 'PASTE-YOUR-WEB3FORMS-KEY-HERE';   // free key from web3forms.com, sent to hi@anasoutoneves.com
var EMAIL    = 'hi@anasoutoneves.com';
var SITE     = 'https://anasoutoneves.com/';
var THANKS   = 'Your message was received, and I\'ll get to it A.S.A.P. Thank you!';
var FROG_WIDTH = 460;                             // on a big screen, in pixels
var CURSOR = 'mix';                               // the cursor: 'mix' (arrow that becomes an icosphere), 'pixel' (only the arrow), 'ico' (only the icosphere), 'face', 'fly', or 'none' for the normal one
var LINKS = [
  ['LINKEDIN',  'https://www.linkedin.com/in/ana-souto-neves'],
  ['INSTAGRAM', 'https://www.instagram.com/ana.soutoneves/'],
  ['CV',        'https://drive.google.com/file/d/1ufDBJNNo7ytgcMjzGcuCXLyq5frLuEBD/view?usp=share_link']
];
var IMG = 'https://freight.cargo.site/w/400/q/85/i/';
// name, page address, picture. The order is the importance: first = biggest, from the 10th on all the same small size
// (only used when there are no pictures on the Portfolio page in Cargo)
var PROJECTS = [
  ['PULSE CLASH', 'PULSE-CLASH', '814c9d916402008be000f8c1ddfea90ff95b07cf678a4eeec45b94cdbf91895e/website_pc_.png'],
  ['M.A.R.A.', 'MARA', '3e6038dbb369aae270f169643416fa7cbf116d45e7d796119637de8ccc616c9d/website_11.png'],
  ['FLOW VR', 'FLOW', '3d9c3c985dac580c9d239468df4323a565623e3452733ce96c3bb437a5d09668/VirtualDesktop.Android-20260104-000715.jpg'],
  ['FUNKY FROG EDITOR', 'FUNKY-FROG', '21f66166fb7dffa23ce5b67866668b210acab3c34c84274e4c1a9c44783d8e34/Screenshot-2026-03-23-at-21.34.52.png'],
  ['NEURONEXASCAPE', 'NEURONEXASCAPE', 'b8ef4740377e14faec2704bd34babb1d3c2885b3448c3fcf231afdd5e318f9aa/website_8.png'],
  ['IMPROVIZER', 'IMPROVIZER', '74a70feb480f3f8eb6fcb99cf6d7649ec5c44e31bf3ad97754976f47be3d2cd8/website_10.png'],
  ['YASSIFIER', 'YASSIFIER', 'f9bf1bb6f498e02d2ecd345a6cf5d8e512c70310fb301e2dd58a8483d7f139cc/website_12.png'],
  ['WHALE POOL', 'WHALE-POOL', 'e90774eeb42a6535d88f2bad0ff3d7d3355dd5808895bf773944870b692c1ebd/website_5.png'],
  ['SYNESTHETIC DINNER', 'SYNESTHETIC-DINNER', '4ad8088978333e7a3f357fbbf602efae617e20ba96c3cf7b0d0d8787e9e8d980/website_13.png'],
  ['GEORGE', 'GEORGE', 'ec702a64dc419709a67348e03f733b7c2346ae8f2daa9584dcb8a6b6ef5da91b/website_6.png'],
  ['SEREDOME', 'SEREDOME', '9530f565e02549d74da404039b15f5b5fb3e7c88eb25095713d70854d2df778d/website_2.png'],
  ['THE GIGGLE VIRUS', 'THE-GIGGLE-VIRUS', '551f8fd21abfa9643a1b68e0b3e0a1945e4cc01cdd7a7786557856aa4473a21f/gigglevirus.png'],
  ['VOICEBOX', 'THE-VOICEBOX-1', '8b617c465289225680142f6016d9c91c64b2727456a90a5f5b959d1317469cac/website_4.png'],
  ['SONIC TWISTER', 'SONIC-TWISTER', '670f18c93043f296c3c75652d08ef2c0401b1b1269ded5c00c40b24a95d4e7f1/234567890.png']
];
// city: [latitude, longitude, where the label sits: l(eft) r(ight) t(op) b(ottom) bl]
var CITIES = {
  'HAMBURG':   [53.5630,  9.9760, 'r'],
  'LINZ':      [48.3069, 14.2858, 'r'],
  'MILAN':     [45.4642,  9.1900, 'r'],
  'LEIDEN':    [52.1601,  4.4970, 't'],
  'ROTTERDAM': [51.9225,  4.4792, 'l'],
  'DORDRECHT': [51.8133,  4.6901, 'bl'],
  'EINDHOVEN': [51.4416,  5.4697, 'r']
};
// newest first: when, project, where, city, project page ('' = no link)
var EXHIBITIONS = [
  ['DEC 2026', 'PULSE CLASH', 'Chaos Communication Congress (40C3)', 'HAMBURG', 'PULSE-CLASH'],
  ['SEP 2026', 'PULSE CLASH', 'Ars Electronica Festival', 'LINZ', 'PULSE-CLASH'],
  ['SEP 2025', 'M.A.R.A.', 'Wibar, Kunstroute Leiden 2025', 'LEIDEN', 'MARA'],
  ['SEP 2025', 'PULSE CLASH', 'Nacht van Ontdekkingen, Days of Art and Science', 'LEIDEN', 'PULSE-CLASH'],
  ['JUN 2025', 'PULSE CLASH', 'TIME, Media Technology MSc, V2_ Lab for the Unstable Media', 'ROTTERDAM', 'PULSE-CLASH'],
  ['APR 2025', 'M.A.R.A.', 'BASE Milano, Milan Design Week', 'MILAN', 'MARA'],
  ['OCT 2024', 'M.A.R.A.', 'Graduation Show, Dutch Design Week', 'EINDHOVEN', 'MARA'],
  ['FEB 2024 + FEB 2023', 'SYNTH DESIGN HACKATHON', 'Synthux Academy and Design Academy Eindhoven', 'EINDHOVEN', ''],
  ['NOV 2023', 'THE IMPROVIZER', 'Art Tech Tour, Energiehuis Dordrecht', 'DORDRECHT', 'IMPROVIZER'],
  ['OCT 2022', 'THE IMPROVIZER', 'Make It Sound Collective Exhibition, Dutch Design Week', 'EINDHOVEN', 'IMPROVIZER'],
  ['OCT 2021', 'AWESOME, THANKS!', 'Student-initiated exhibition, Humperdincklaan Studios', 'EINDHOVEN', '']
];
// newest first: when, who published it, title, project, link
var PUBLICATIONS = [
  ['SEP 2025', 'Nacht van Ontdekkingen', 'Abdolrahim Tooranian & Ana Souto Neves, CRITTERS: Pulse Clash', 'PULSE CLASH', 'https://www.nachtvanontdekkingen.nl/abdolrahim-tooranian-ana-souto-neves/'],
  ['JUN 2025', 'V2_ Lab for the Unstable Media', 'TIME: A Media Technology MSc Exhibition', 'PULSE CLASH', 'https://v2.nl/events/time-a-media-technology-msc-exhibition'],
  ['APR 2025', 'BASE Milano', 'Ana Souto Neves, M.A.R.A.', 'M.A.R.A.', 'https://base.milano.it/en/ana-souto-neves-mara/'],
  ['APR 2025', 'Design Academy Eindhoven', 'DAE Community in Milan Design Week 2025', 'M.A.R.A.', 'https://www.designacademy.nl/page/8054/dae-community-in-milan-design-week-2025'],
  ['APR 2025', 'ArchiPanic', 'Milan Design Week 2025 Highlights', 'M.A.R.A.', 'https://www.archipanic.com/portfolio/milan-design-week-2025/'],
  ['APR 2025', 'Interni Magazine', 'Il caleidoscopio di proposte di Zona Tortona racconta anche nuovi modi di stare insieme', 'M.A.R.A.', 'https://www.internimagazine.com/fuorisalone-en/fuorisalone-2025-en/fuorisalone-2025-il-caleidoscopio-di-proposte-di-zona-tortona-racconta-anche-nuovi-modi-di-stare-insieme'],
  ['APR 2025', 'AISE', 'We Will Design 2025, Making Kin: Quinta edizione del laboratorio sperimentale di BASE Milano', 'M.A.R.A.', 'https://www.aise.it/anno/we-will-design-2025--making-kin-quinta-edizione-del-laboratorio-sperimentale-di-base-milano-/215817/1'],
  ['APR 2025', 'ADC Group', 'We Will Design: The Convivial Laboratory', 'M.A.R.A.', 'https://www.adcgroup.it/e20-express/portfolio-eventi/culturale/we-will-design-the-convivial-laboratory-base-milano-presenta-the-convivial-laboratory-the-camp-e-temporary-home-1.html'],
  ['APR 2025', "Itinerari nell'Arte", 'We Will Design 2025, Making Kin', 'M.A.R.A.', 'https://www.itinerarinellarte.it/en/exhibitions/we-will-design-2025-making-kin-12735'],
  ['APR 2025', 'Lulop.com', 'BASE Milano, We Will Design: Making Kin', 'M.A.R.A.', 'https://lulop.com/en_EN/post/show/322075/base-milano-we-will-design-mak.html'],
  ['APR 2025', 'Art & Glamour', 'Design Week: BASE Milano fino al 13.04.2025', 'M.A.R.A.', 'https://artandglamour.it/design-week-base-milano-fino-al-13-04-2025/'],
  ['MAR 2025', 'Forbes Italia', 'Fuorisalone: 8 installazioni in cui il design \u00e8 strumento sociale', 'M.A.R.A.', 'https://forbes.it/2025/03/28/fuorisalone-8-installazioni-design-strumento-sociale'],
  ['JAN 2025', 'Balmly Magazine', 'M.A.R.A. (Mental Aid Relaxation Assistant)', 'M.A.R.A.', 'https://www.instagram.com/p/DCjyOu6SEXR/'],
  ['OCT 2024', 'Eindhoven News', 'Game as a Solution to Stress and Anxiety', 'M.A.R.A.', 'https://eindhovennews.com/news/2024/10/game-as-a-solution-to-stress-and-anxiety/']
];
// graphic design archive, one page each: title, link (or page address on this site), picture, tall or wide
// (only used when there are no pictures on the archive page in Cargo)
var ARCHIVE = [
  ['BOLD', 'BOLD', '8d095e2f33ff7f6d7a6f6129114c16f2a7899aad8d473cb7b4cd9542f16e022b/WhatsApp-Image-2022-10-02-at-17.18.34-13.jpeg', 'wide'],
  ['PSYCHOTHERAPY & AI', 'https://drive.google.com/file/d/1L5NWMVSfrNXzuOAUDNqyAkKOL2zOexy-/view?usp=share_link', 'f85f5cc4259543ae9469e0375e2056ab1c30116c2585822cbf475f031117b7cf/Screenshot-2025-05-07-at-12.26.32.png', 'wide'],
  ['RESEARCH BOOK: DATA HARVESTING', 'https://drive.google.com/file/d/1vM5ITyYYhUbIPqhzCy3NZ2IPvr3XVcAi/view?usp=drive_link', '83c689bef7c8eccc07e5ce8bf09e1a3c2a7cbcbd20fbae38a98c40b7920d8a81/asfghbjnkm-01.png', 'tall'],
  ['THE ORANGE BEACH SHELTER', 'https://drive.google.com/file/d/1YMZ6wzS4p7UzZCFouRXuPKizmluLj7Cn/view?usp=drive_link', '089aa6593c54091e036f475deb9b91efda6540418a602aad0f605e4957b93eba/asfghbjnkm-04.png', 'wide'],
  ['SJOELEN: THE EXTREME VERSION', 'https://drive.google.com/file/d/1N9N2mCQvxjVZq_yFhbaAv7jVe-Q-yajt/view?usp=sharing', 'afe92f3f073d3e05da530d4692a86f3c59d2e5ec2d924c79f90d4c4bab3a3201/Screenshot-2026-04-02-at-16.29.39.png', 'tall'],
  ['FLOW', 'https://drive.google.com/file/d/17Adu3AoeMRLeIc7eS970VbvkzYqrf8oW/view?usp=share_link', '28c28b81c54a7fe01de9cc0dad4ef7a7b1068492543b686205ca47c175ce38f4/Screenshot-2026-05-04-at-10.16.06.png', 'tall'],
  ['COMPATRESS', 'https://drive.google.com/file/d/1MvPf2vpu_B6JBuZkbfQeg_nsT-qdgkOJ/view?usp=share_link', '7e4c185f8200fc6c85c850bc2c2c443e4ee1e2cd45c37ddd91dd41e14f86a553/Screenshot-2025-05-07-at-12.30.37.png', 'wide'],
  ['SONIC TWISTER', 'https://drive.google.com/file/d/135A1awKEpgrkHKnll7B0zGoc-qxbgLdo/view?usp=share_link', '354c5d48de67832dafd5f4b55de78a80e2715070f3a585cada7a64bdcb26d620/Screenshot-2025-05-07-at-12.31.23.png', 'wide'],
  ['RESEARCH BOOK: METAVERSE', 'https://drive.google.com/file/d/1vZBGZykaSCvB1pLPZ4cWFIYTfpfw6HXf/view?usp=drive_link', '519ac18b21b589b6acf1345c04358f79e62a65446eec9312370ad767c5e2909d/asfghbjnkm-02.png', 'tall'],
  ['THE VOICEBOX PROCESS BOOK', 'https://drive.google.com/file/d/1DIQN8Ru-54hbjnnqtH2-2ZSoexJJzC0i/view?usp=drive_link', 'a2ef75a721b9db346a1d9df85b748062f11d3ac9edfc48384aae03c33d8adb4a/sdfghjk.png', 'wide'],
  ['TIME EXHIBITION', 'https://drive.google.com/file/d/1xuZqYHqdFMmAiqZ4er2EXA58iXvGvFSb/view?usp=sharing', 'dcde60c9c852ebc039fc9c6e13983411c1bb0caa60cf6f27cfc7dd6f1b335cdb/Screenshot-2025-07-18-at-01.21.18.png', 'tall'],
  ['MEET THE IMPROVIZER', 'https://drive.google.com/file/d/1k-YuzWxI8FNLiIAsBsjMsD6W2Oz_tkzh/view?usp=drive_link', '2e639d0ed35f039d7acba929edd05cdfaa07a575ff7a63ecca98241d8e5e59e7/asfghbjnkm-03.png', 'wide'],
  ['THIS IS NOT A COOKIE', 'https://drive.google.com/file/d/1U4nL0ha9Bt5zBCpPT9Q5uFevL5EgXEXM/view?usp=share_link', 'd31a81091d66f89f78bb8ed06bbf8bb217b076313afa423f115b2f6be575b21e/Screenshot-2026-11-23-at-10.26.47.png', 'wide']
];
/* ========================== END SETTINGS ========================== */

var CFG = window.ASN_PREVIEW || {};            // only used by the preview page
var LAND = '-441,6473,-38,-19,28,52;-267,6048,-62,-38,-80,44,-51,12,-30,-18,-36,41,88,52,40,56,-12,62,-58,-18,57,69,94,29,24,57,6,75,-30,-8,-40,58,14,86,-53,-32,-56,-4,-62,18,46,112,-21,35,5,63,-53,-40,-19,-77,-21,0,16,118,42,127,-46,-41,-48,33,57,95,-23,27,21,31,-3,63,45,0,-18,67,33,5,-6,49,36,-2,166,24,-16,-60,-78,-69,13,-26,-27,-45,73,24,132,-1,30,-39,-48,-116,-33,-55,-62,-32,56,-12,-71,-52,76,0,45,-22,50,-60,36,-139,62,-47,59,-66,-13,-16,56,-145,-30,-43,23,-16,28,26,50,-1,60,-34,9,-47,-19,-62,-28,-40,-53,-18,14,-26,-20,-29,73,-4,-2,-29,-120,-67,-99,1,-63,21,-10,-24,-51,-4,-1,-19,-96,18,-40,-13,-39,-64,-38,26,-56,-16,-50,-42,-11,35,76,84,39,65,105,3;-420,6327,-17,-32,-20,42;-578,6852,-40,-10,8,64;-613,6778,4,-49,-36,31;-620,7226,-35,-51,13,-14,-54,-51,-5,90,77,53;-614,7065,0,-36,47,-16,-28,-34,-81,74,51,39;-622,6456,-43,-5,-40,60,-31,-49,-49,16,-27,34,37,35,53,82,75,26,34,-4,55,-96,-3,-67,-41,-38;2700,5547,-15,-3,-23,-19,-31,-9,-15,-31,-70,-12,-57,-29,-31,32,-40,-4,-104,27,-26,-21,-11,24,-64,45,41,101,27,-8,-16,79,38,56,68,75,26,5,13,68,-44,74,-6,34,35,10,41,46,91,12,66,-4,107,-23;2700,4448,-22,-11,-21,0,22,16,-68,-2,-7,16,29,30,0,37,29,22,-30,42,26,31,42,11;952,5415,1,-37,5,-32,87,-28,-2,-46,-23,10,-26,-37,-41,-8,-27,24,-30,-93,-50,60,-9,29,-58,-76,-77,1,-25,34,-1,37,-33,2,-34,-41,-3,40,94,131,5,25,57,15,80,0,20,26;1907,7126,-25,-24,9,-57,-76,-89,-1,118,40,51;1653,6842,-12,50,62,143,9,-5;1139,7356,25,-22,16,71,-8,41,668,0,-18,-15,29,-3,-22,-58,-150,-101,-2,-71,-22,-76,10,-58,-12,-80,-53,-154,-128,-16,-51,-54,13,-54,-16,-23,-86,-9,-43,12,5,69,-43,87,37,59,-46,53,-69,150,-3,48,-25,28,-18,68,-8,116;-179,4828,38,-23,-7,-23,118,-34,26,-19,67,0,7,22,73,-34,27,-13,33,-20,62,-2,56,12,4,-65,-94,-64,-23,-24,-105,-30,-52,-74,-735,0,-9,67,72,70,-33,18,-8,36,-53,6,-25,-20,-82,8,1,32,-57,-26,9,45,-24,71,-31,25,37,49,62,14,-1,19,56,26,44,-23,160,-2,114,-23,91,14,57,-20,17,11,53,-17;2254,5648,-41,-101,-36,-10,-32,32,-96,-4,-16,-35,-43,-24,-111,-20,-6,-32,-97,-2,-61,35,-29,57,9,32,24,40,57,4,40,56,67,39,32,-17,29,31,33,-35,-1,-26,86,29,102,3;1652,5265,-88,-43,-1,-53,-35,-15,6,-38,-49,0,-31,26,-17,-24,-49,-7,-30,12,14,10,-15,36,6,49,-25,12,32,38,80,-15,50,30,96,8,13,27,19,-1;2270,4943,-28,-32,14,-77,42,-37,-27,-41,-24,-6,5,-54,-18,-17,-78,-9,19,57,-36,11,-63,69,-41,-59,-80,53,-36,44,30,23,-25,37,34,11,-43,36,20,81,-34,-2,13,47,-23,105,62,32,71,-7,53,-51,0,-38,66,-42,-7,-47,73,-45,41,23,22,-14,-23,-24;2096,6662,-37,-52,60,-8,4,58,84,-36,50,0,26,-39,-7,-83,-255,11,-61,7,37,79,55,13,38,52;2700,4931,-78,-20,-72,-47,-107,17,-120,11,-31,-5,10,29,-32,27,-21,27,23,24,-22,14,-41,-23,-73,45,7,47,-66,42,0,38,-53,51,80,20,75,130,21,54,29,33,59,33,26,21,104,-27,40,4,31,-32,57,29,70,12,15,31,31,9,36,-16,2,-4;-878,4628,57,26,-1,-32,82,-8,25,20,53,-6,8,-36,33,-18,-72,-70,9,-67,-196,0,14,70,-22,107;2360,6031,6,-34,44,-74,-13,-68,-26,-5,-68,-75,-38,-56,16,-79,-27,8,-90,52,-102,-3,-86,-29,1,26,-33,35,-29,-31,-32,17,-27,57,-53,24,-15,-10,-46,44,-54,27,11,-29,-31,-22,-47,51,21,24,-106,37,-37,32,-18,-24,21,62,-42,93,15,41,-13,73,-49,58,29,67,-16,75,-5,24,0,14,198,58,37,45,70,30,106,19,35,-70,31,-14,62,19,61,-7,255,-11,61,-27,11,-44,41,-154,-5,-60,-43,-24,-21,-43,45,-35;1172,7446,8,-41,-16,-71,-25,22,-56,28,-20,62,-12,0,-33,-96,-48,0,-118,-136,-35,-29,-71,-24,-91,20,-84,76,-19,39,9,55,49,-28,-21,37,6,47,28,39,-4,0,-83,-65,-23,12,12,53;599,5909,-30,3,-5,11,10,14,9,31,-22,12,-13,14,-17,-5,-21,14,-7,20,-18,-11,-9,14,-12,-11,-14,9,-12,-8,2,-9,-18,3,-21,9,-19,-6,-23,8,-14,13,10,8,34,-2,25,-19,14,2,-27,20,17,3,-23,32,13,30,13,10,27,41,8,22,12,60,9,22,12,-5,47,31,17,29,34,18,19,5,76,6,15,-19,23,-8,-1,-47,-18,-61,-26,0,-6,-17,6,-11,22,-3,7,-10,-6,-29,-26,-20,8,-17,-6,-11,-38,-14,-19,9,-22,-12,0,-7,24,-44,0,-12,-11,-30,5,-13,-23,-26,15,-12;422,6010,-5,-13,-27,-16,-32,13,-11,-7,-12,21,24,4,29,-7,13,6;1919,4845,36,-44,80,-53,-32,-13,3,-25,-41,11,-37,-61,6,-41,-45,51,-37,25,-8,17,0,56,18,8,32,64;2662,5525,23,19,15,3,0,-42,-2,4;2156,4670,78,9,50,-44,17,-37,-9,-51,-43,-29,-56,-1,-35,-32,-62,-2,-22,7,-25,49,8,80,49,40;612,5810,37,-51,-14,-53,-56,13,-5,59;2276,6502,7,83,-26,39,-50,0,-84,36,-18,142,103,61,80,-2,124,-24,78,24,17,-35,52,-13,69,-68,32,-14,-14,-58,30,-8,-90,-66,-31,-101,-73,-37,-5,-24,-129,-6,-11,44;2660,6731,-32,14,-69,68,-52,13,-17,35,-78,-24,-124,24,-80,2,-103,-61,2,137,28,35,38,103,83,28,58,-74,15,-44,36,-21,63,37,12,28,-8,102,79,36,88,-42,54,-58,44,15,3,-1,0,-327;2035,4748,41,59,63,-69,36,-11,-19,-57,-50,-11,-49,-40,-8,47,-43,44,-3,25;702,5182,77,-1,58,76,9,-29,50,-60,30,93,27,-24,41,8,26,37,23,-10,2,46,58,-10,10,21,104,21,22,-56,131,-26,-32,-38,25,-12,-6,-49,15,-36,-9,27,-136,-47,-5,-29,30,-39,-27,-34,15,-70,29,-32,82,-53,18,-31,32,-96,86,-86,30,-16,79,1,19,-24,-14,-43,109,-50,86,-54,14,-20,-91,0,-1,0,-2,0,-232,0,-7,22,-67,21,-37,54,-64,1,-46,30,-99,110,-34,18,-59,70,-66,150,-76,41,-53,14,-68,-69,-59,-22,19,44,-78,36,13,53,-40,57,45,17,8,23,-35,44;963,4487,16,-43,0,-7,-148,0,-12,20,3,34,35,-8,66,54;-722,6629,-53,-82,-37,-35,27,-34,49,-16,31,49,40,-60,43,5,-13,-17,21,-70,11,-108,-29,-112,-121,-24,-14,-20,-114,-64,-103,-16,26,33,-54,-14,37,36,-63,7,42,44,-43,0,76,67,-29,4,40,35,22,52,37,18,-54,5,-65,53,40,9,-18,21,4,62,-20,28,74,7,78,-10,-8,18,49,51,-63,7,38,36,11,45,74,8,28,28,29,-20;2213,5547,64,-45,11,-24,-59,-33,-29,-33,-21,-54,-75,-130,-80,-20,-71,7,-62,-32,-47,-24,-63,4,-40,23,-89,79,-24,52,-19,1,36,21,10,109,52,-6,8,45,61,-35,97,2,6,32,111,20,43,24,16,35,96,4,32,-32;2632,4598,30,-42,-29,-22,0,-37,-29,-30,-18,15,-76,20,-31,-18,-31,12,-40,-30,-32,3,8,-32,-290,0,9,16,-7,30,62,2,35,32,56,1,43,29,72,7,88,22,73,-41,88,19,-6,38;952,5415,-90,36,-20,-26,-80,0,-4,70,26,87,29,51,-68,27,-72,1,-38,45,14,53,-37,51,6,17,18,13,-2,21,-17,15,7,8,-25,25,6,24,-15,12,23,26,-5,13,11,30,0,12,-24,44,0,7,22,12,19,-9,38,14,6,11,-8,17,26,20,6,29,-7,10,-22,3,-6,11,6,17,26,0,18,61,1,47,-15,16,6,30,17,21,35,3,38,-1,16,-25,-6,-13,14,-4,8,27,16,-15,5,7,-1,38,9,16,28,-7,31,4,11,-8,27,-36,4,0,-32,44,-33,11,-8,13,1,45,-13,9,-13,-4,0,18,30,12,1,12,-28,44,-1,19,107,-13,40,-58,59,-30,28,11,-9,-66,48,-8,71,38,47,51,45,-10,42,-46,28,2,14,-51,39,-21,16,-75,-29,-67,49,-58,13,-73,-15,-41,42,-93,-21,-62,-44,6,-192,-87,-24,-39,30,-32,-12,-24,24,-43,119,-106,-15,-36,-86,-55,25,-75,-4,-27,-34,29,-47,7,-123,-47,-55,21,-12,-34,-56,39;1371,6506,-34,-23,-19,51,24,27;1421,6433,0,-14,-28,2,-10,42;948,4745,8,-87,-37,-104,-38,27,-19,46,-5,57,14,27;762,5425,-57,-15,-5,-25,-94,-131,3,-40,34,41,33,-2,1,-37,25,-34,-21,-31,35,-44,-8,-23,-45,-17,40,-57,-13,-53,78,-36,-19,-44,-5,-2,-6,-2,-89,-78,-38,-13,-70,21,-35,30,-43,-8,-58,28,-79,-55,-21,-38,16,-66,-56,-12,-62,2,-33,20,-27,13,-73,34,-7,-22,-67,0,-26,19,-118,34,7,23,-38,23,30,21,25,139,16,138,31,-32,-26,61,-12,83,-64,29,-41,95,23,21,-53,1,7,23,-73,33,-74,22,-41,-3,-37,33,35,19,-39,29,0,27,149,46,54,-46,24,16,107,1,-18,23,-2,61,-28,74,60,-1,12,-45,98,-14,58,24,-29,9,6,30,105,45,35,40,-1,77,33,40,62,16,14,-45,17,-16,27,11,12,-18,4,-21,36,-12,4,-20,37,-1,13,-12,2,-23,-5,-18,23,-6,29,9,5,15,15,6,-7,-28,8,-26,14,-2,27,-15,23,-26,28,4,56,-13,38,-45,72,-1,68,-27,-29,-51,-26,-87;2700,7083,-3,1,-44,-15,-54,58,-88,42,-79,-36,21,91,-42,-16,-34,18,-34,107,7,54,58,19,30,35,60,5,183,0,16,-9,3,-1;2262,7276,67,-27,-56,-48,-54,-15,-31,21,-2,45;2292,7315,-38,-26,-48,49,53,27;1257,6752,-35,-57,19,-32,-32,-17,-4,-65,-19,-7,-20,72,-37,3,-31,91,34,6,16,34,34,-44,5,48,35,27,36,-10;974,6583,-107,13,-5,91,-49,32,3,180,51,-20,58,94,-26,1,-22,-53,-30,-11,-18,34,33,48,93,22,41,64,57,29,-1,-91,-23,-45,-1,-69,57,-18,1,-41,-54,-15,-14,-62,-59,-66,8,-40,-21,-40;1064,6720,14,-84,-34,-14,-45,20,-13,62;1136,6594,38,-14,-28,-31,-42,25;1509,6617,-41,14,9,34;1883,5715,-67,-39,-40,-56,-57,-4,-24,-40,-47,30,-42,-7,-75,34,-34,1,-28,-58,-64,0,-23,25,-119,106,-24,43,12,24,-30,32,24,39,192,87,44,-6,18,24,37,-32,106,-37,-21,-24,47,-51,31,22,-11,29,54,-27,46,-44,15,10,53,-24;1358,5123,30,-12,49,7,17,24,31,-26,49,0,-6,38,35,15,1,53,88,43,89,-79,40,-23,63,-4,47,24,23,-105,-13,-47,-35,30,-85,0,-89,28,-39,-8,-24,-30,-50,24,-5,-58,39,-41,8,-36,50,-61,56,-46,31,-70,-68,63,-51,20,-40,-3,-87,102,35,3,-57,60,-4,53,-55,37,-34,-71,-34,38;1844,4712,8,-17,-85,63;2700,4640,-42,-11,-26,-31,-25,-6,6,-38,-88,-19,-73,41,-88,-22,-72,-7,9,51,-17,37,-50,44,18,17,-5,54,24,6,27,41,-42,37,-14,77,28,32,32,-27,-10,-29,31,5,120,-11,107,-17,72,47,78,20;1919,4845,-25,-5,-32,-64,-18,-8,0,-56,-77,46,-9,5,-31,70,-56,46,-50,61,-8,36,-39,41,5,58,50,-24,24,30,39,8,89,-28,85,0,35,-30,34,2,-20,-81,43,-36,-34,-11,25,-37;422,6010,18,-3,-2,9,12,8,14,-9,12,11,9,-14,18,11,7,-20,21,-14,17,5,13,-14,22,-12,-9,-31,-10,-14,5,-11,30,-3,25,-25,-7,-8,17,-15,2,-21,-18,-13,-6,-17,-38,-32,5,-59,-28,-4,-23,26,-27,15,-14,2,-8,26,7,28,-15,-6,-5,-15,-29,-9,-23,6,5,18,-2,23,-13,12,-37,1,-4,20,-36,12,-4,21,-12,18,-27,-11,-17,16,-14,45,43,27,39,18,12,-21,11,7,32,-13,27,16;2700,6072,-107,23,-66,4,-91,-12,-41,-46,-35,-10,5,84,-45,35,21,43,43,24,5,60,-41,154,129,6,5,24,73,37,31,101,90,66,-30,8,14,58,40,25;953,5378,-1,37,23,8,56,-39,12,34,55,-21,123,47,47,-7,34,-29,4,27,-25,75,86,55,15,36,23,-25,64,0,28,58,34,-1,75,-34,42,7,47,-30,-9,-32,29,-57,-8,-45,-52,6,-10,-109,-36,-21,-13,-27,-96,-8,-50,-30,-80,15,-131,26,-22,56,-104,-21,-10,-21,-58,10,-87,28;1934,4619,-6,41,37,61,41,-11,43,-44,8,-47,-8,-80,25,-49,22,-7,7,-30,-9,-16,-155,0,-5,21,12,36,-2,65,14,49';

/* colours taken from the frog picture on the home page */
var C = { bg: '#141414', blue: [112,168,250], ice: [205,232,246], slate: [103,121,134], white: [255,255,255] };
function rgba(c, a) { return 'rgba(' + (c[0]|0) + ',' + (c[1]|0) + ',' + (c[2]|0) + ',' + a + ')'; }
function mix(a, b, t) { return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t]; }
var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
function still() { return !!(calm && calm.matches); }
function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]; }); }

var CSS = [
'.asn{--ice:#cde8f6;--blue:#70a8fa;--bg:#141414;position:relative;box-sizing:border-box;width:100%;background:var(--bg);color:#fff;font-family:"Lab Mono","Courier New",monospace;font-size:15px;line-height:1.4;letter-spacing:.04em;overflow:hidden;text-align:left}',
'.asn *{box-sizing:border-box}',
'.asn .asn-h{font-family:"Lab Mono","Courier New",monospace;font-weight:400;font-size:clamp(30px,4.1vw,56px);line-height:1;letter-spacing:.02em;margin:0;color:#fff;text-transform:uppercase}',
'.asn a.asn-a,.asn a.asn-a:hover{color:#fff;text-decoration:none;border:0}',
'.asn a.asn-a:hover,.asn a.asn-a:focus-visible{color:var(--blue)}',
'.asn button{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;border-radius:0;margin:0;padding:0;cursor:pointer;text-align:left}',
'.asn :focus-visible{outline:1px solid var(--blue);outline-offset:4px}',
'.asn canvas{position:absolute;inset:0;width:100%;height:100%;display:block;max-width:none}',
/* contact */
'.asn-contact .asn-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:48px;padding:56px 32px 120px;min-height:min(760px,100vh)}',
'.asn-contact .asn-in{position:relative;z-index:1}.asn-contact .asn-formwrap{background:rgba(20,20,20,.9)}.asn-contact .asn-h,.asn-contact .asn-links a{text-shadow:0 0 6px #141414,0 0 6px #141414}',
'.asn-contact .asn-links{margin:36px 0 0;display:grid;gap:10px;justify-items:start}',
'.asn-contact .asn-links a{overflow-wrap:anywhere}',
'.asn-contact form{display:grid;gap:26px;align-content:start;position:relative;padding:30px 30px 28px}',
'.asn-contact form:before,.asn-contact form:after,.asn-contact .asn-c:before,.asn-contact .asn-c:after{content:"+";position:absolute;color:var(--blue);line-height:1;font-size:18px}',
'.asn-contact form:before{left:-5px;top:-9px}.asn-contact form:after{right:-5px;top:-9px}',
'.asn-contact .asn-c{position:absolute;inset:0;pointer-events:none;border:1px dashed rgba(112,168,250,.55)}',
'.asn-contact .asn-c:before{left:-6px;bottom:-9px}.asn-contact .asn-c:after{right:-6px;bottom:-9px}',
'.asn-contact label{display:grid;gap:8px;color:var(--ice)}',
'.asn-contact input,.asn-contact textarea{font:inherit;font-size:16px;letter-spacing:.02em;color:#fff;background:transparent;border:0;border-bottom:1px solid rgba(205,232,246,.45);border-radius:0;padding:8px 0;width:100%;margin:0;box-shadow:none;-webkit-appearance:none;appearance:none}',
'.asn-contact textarea{min-height:132px;resize:vertical;line-height:1.5}',
'.asn-contact input:focus,.asn-contact textarea:focus{outline:0;border-color:var(--blue);box-shadow:0 1px 0 var(--blue)}',
'.asn-contact .asn-bad input,.asn-contact .asn-bad textarea{border-color:#fff;border-bottom-style:dashed}',
'.asn-contact .asn-err{color:#fff;min-height:0}',
'.asn-contact .asn-hp{position:absolute;left:-9999px;opacity:0;height:0;width:0}',
'.asn-contact button.asn-send{justify-self:start;border:1px solid var(--ice);padding:12px 22px;color:#fff;transition:background .15s,color .15s}',
'.asn-contact button.asn-send:hover{background:var(--ice);color:#141414}',
'.asn-contact .asn-done{position:absolute;inset:0;display:none;align-content:center;justify-items:start;gap:18px;padding:30px}',
'.asn-contact .asn-done p{margin:0;font-size:clamp(20px,2.2vw,30px);line-height:1.3;outline:0;text-wrap:balance}',
'.asn-contact .asn-formwrap{position:relative;align-self:start}',
'.asn-contact.is-sent form,.asn-contact.is-eaten form{visibility:hidden}.asn-contact.is-sent .asn-done{display:grid}',
'.asn-contact.asn-narrow .asn-in{grid-template-columns:minmax(0,1fr);gap:36px;padding:40px 20px 130px}',
'.asn-contact.asn-narrow form{padding:24px 18px}',
'.asn-frog,.asn-tongue{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;z-index:2147480000;pointer-events:none;max-width:none}',
/* map */
'.asn-map .asn-grid{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(300px,1fr)}',
'.asn-map .asn-stage{position:relative;height:min(780px,86vh);min-height:520px;overflow:hidden;overflow:clip}',
'.asn-map .asn-top{text-shadow:0 0 8px #141414,0 0 8px #141414;position:absolute;left:32px;top:40px;z-index:3;pointer-events:none}',
'.asn-map .asn-zoom{position:absolute;left:32px;bottom:26px;z-index:3;display:flex;gap:22px}',
'.asn-map .asn-zoom button{padding:8px 0;border-bottom:1px solid transparent;color:rgba(255,255,255,.72)}',
'.asn-map .asn-zoom button[aria-pressed=true]{color:#fff;border-color:var(--blue)}',
'.asn-map .asn-city{position:absolute;left:0;top:0;z-index:2;width:36px;height:36px;margin:-18px 0 0 -18px;will-change:transform}',
'.asn-map .asn-city span{position:absolute;white-space:nowrap;font-size:13px;line-height:1.1;padding:2px 3px;text-shadow:0 0 4px #141414,0 0 4px #141414,0 0 4px #141414}',
'.asn-map .asn-city.r span{left:32px;top:50%;transform:translateY(-50%)}.asn-map .asn-city.l span{right:32px;top:50%;transform:translateY(-50%)}',
'.asn-map .asn-city.t span{bottom:31px;left:50%;transform:translateX(-50%)}.asn-map .asn-city.b span{top:31px;left:50%;transform:translateX(-50%)}',
'.asn-map .asn-city.bl span{right:20px;top:26px}',
'.asn-map .asn-city.on span{color:#70a8fa}',
'.asn-map .asn-box{position:absolute;right:22px;bottom:70px;z-index:3;width:128px;height:128px;border-radius:50%;display:grid;place-items:center;color:var(--ice);background:rgba(20,20,20,.88)}',
'.asn-map .asn-box svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.asn-map .asn-box text{fill:currentColor;font-family:"Lab Mono","Courier New",monospace;font-size:13px;letter-spacing:0;white-space:pre}',
'.asn-map .asn-box pre{margin:0;font:inherit;font-size:12.5px;line-height:.86;letter-spacing:0;white-space:pre}.asn-map .asn-box pre b{font-weight:400;color:#fff}',
'.asn-map .asn-box:hover,.asn-map .asn-box:focus-visible{color:#fff}.asn-map .asn-box:focus-visible{outline-offset:2px}@media(prefers-reduced-motion:no-preference){.asn-map .asn-box:hover svg{animation:asn-turn 14s linear infinite}}@keyframes asn-turn{to{transform:rotate(360deg)}}',
'.asn-map .asn-pubs{position:absolute;inset:0;z-index:5;overflow:auto;background:rgba(20,20,20,.975);padding:calc(40px + var(--top)) 32px 90px;scrollbar-width:thin;scrollbar-color:#677986 transparent}.asn-map .asn-pubs[hidden]{display:none}',
'.asn-map .asn-pubh{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:22px}.asn-map .asn-pubh h3{font:inherit;font-size:clamp(24px,2.6vw,34px);line-height:1;margin:0;color:#fff;text-transform:uppercase}.asn-map .asn-pubh button{font-size:20px;letter-spacing:0;padding:10px;min-width:44px;min-height:44px}.asn-map .asn-pubh button:hover{color:var(--blue)}',
'.asn-map .asn-pubs ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:0 32px}.asn-map .asn-pubs li,.asn-map .asn-pubs li:first-child{padding:0;border-top:1px solid rgba(205,232,246,.2);opacity:1!important}.asn-map .asn-pubs li a{display:block;padding:14px 0 16px}.asn-map .asn-pubs li a:hover .p{color:var(--blue)}',
'.asn-map.asn-narrow .asn-box{right:10px;bottom:16px;width:116px;height:116px}.asn-map.asn-narrow .asn-pubs{padding:calc(26px + var(--top)) 20px 40px}',
'.asn-map ol{list-style:none;margin:0;padding:40px 32px 40px 24px;height:min(780px,86vh);min-height:520px;overflow:auto;scrollbar-width:thin;scrollbar-color:#677986 transparent}',
'.asn-map li{margin:0;padding:14px 0 15px;border-top:1px solid rgba(205,232,246,.2);font-size:14px;transition:opacity .2s}',
'.asn-map li:first-child{border-top:0;padding-top:4px}',
'.asn-map li .p{display:block;font-size:16px;color:#fff}.asn-map li .w{display:block;color:var(--ice);margin-top:3px;letter-spacing:0}.asn-map li .d{color:var(--blue)}',
'.asn-map.has-focus li{opacity:.42}.asn-map.has-focus li.on{opacity:1}',
'.asn-map.asn-narrow .asn-grid{grid-template-columns:minmax(0,1fr)}.asn-map.asn-narrow .asn-stage{height:500px;min-height:0}.asn-map.asn-narrow ol{height:auto;min-height:0;padding:16px 20px 32px}',
'.asn-map.asn-narrow .asn-top{left:20px;top:26px}.asn-map.asn-narrow .asn-zoom{left:20px;bottom:14px}',
/* room for the fixed menu */
'.asn{--top:0px}.asn.asn-nav{--top:54px}.asn-map.asn-nav .asn-stage,.asn-map.asn-nav ol{height:min(980px,100vh);min-height:640px}.asn-map.asn-nav ol{padding-top:94px;padding-bottom:96px}.asn-map.asn-nav .asn-zoom{bottom:74px}.asn-contact.asn-nav .asn-in{min-height:max(700px,100vh)}.asn-map.asn-nav.asn-narrow .asn-stage{height:560px;min-height:0}.asn-map.asn-nav.asn-narrow ol{height:auto;min-height:0;padding:16px 20px 72px}.asn-map.asn-nav.asn-narrow .asn-zoom{bottom:14px}.asn.asn-nav.asn-narrow .asn-top{top:76px!important}',
'.asn.asn-nav .asn-top{top:92px!important}.asn-contact.asn-nav .asn-in{padding-top:104px!important}.asn-projects.asn-nav{min-height:720px}',
/* projects */
'.asn-projects{height:min(980px,100vh);min-height:680px}',
'.asn-projects .asn-top{position:absolute;left:32px;top:40px;z-index:6;pointer-events:none;display:flex;flex-wrap:wrap;align-items:center;gap:14px 26px}',
'.asn-projects .asn-dice{pointer-events:auto;white-space:pre;font-size:20px;line-height:1;letter-spacing:0;padding:12px 16px;min-height:44px;border:1px solid var(--ice);background:#141414;color:#fff;transition:background .15s,color .15s}',
'@media(hover:hover){.asn-projects .asn-dice:hover{background:var(--ice);color:#141414}}.asn-projects .asn-dice:active{background:var(--ice);color:#141414}.asn-projects .asn-say{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}',
'.asn-projects a.asn-n.star{z-index:3}.asn-projects a.asn-n.star .asn-t{font-size:20px;letter-spacing:.04em;max-width:none;white-space:nowrap}',
'.asn-projects a.asn-n{position:absolute;left:0;top:0;z-index:1;display:block;border:0;padding:0;text-decoration:none;will-change:transform;-webkit-user-drag:none;touch-action:manipulation}',
'.asn-projects a.asn-n:hover,.asn-projects a.asn-n.on{z-index:4}',
'.asn-projects .asn-pic{position:absolute;inset:0;background:#141414 center/cover no-repeat;clip-path:polygon(50% 0,93.3% 25%,93.3% 75%,50% 100%,6.7% 75%,6.7% 25%);transition:filter .2s}',
'.asn-projects .asn-t{position:absolute;left:50%;top:100%;transform:translate(-50%,2px);white-space:nowrap;color:#fff;font-size:12px;line-height:1.2;padding:2px 4px;text-shadow:0 0 4px #141414,0 0 4px #141414,0 0 4px #141414;transition:color .15s}',
'.asn-projects a.on .asn-t{color:#70a8fa}',
'.asn-projects.asn-narrow{height:auto;min-height:0;aspect-ratio:auto}.asn-projects.asn-narrow .asn-top{left:20px;top:26px}.asn-projects.asn-narrow .asn-t{font-size:11px;letter-spacing:0;white-space:normal;width:max-content;max-width:92px;text-align:center}',
'/* archive book */',
'.asn-book{height:min(980px,100vh);min-height:700px;-webkit-user-select:none;user-select:none}',
'.asn-book .asn-top{position:absolute;left:32px;right:32px;top:40px;z-index:6;pointer-events:none;display:flex;flex-wrap:wrap;align-items:center;gap:14px 26px}',
'.asn-book .asn-top .asn-h{text-shadow:0 0 8px #141414,0 0 8px #141414}',
'.asn-book .asn-rand{pointer-events:auto;white-space:nowrap;font-size:16px;line-height:1;padding:13px 16px;min-height:44px;border:1px solid var(--ice);background:#141414;color:#fff;transition:background .15s,color .15s}.asn-book .asn-rand span{white-space:pre;letter-spacing:0}',
'@media(hover:hover){.asn-book .asn-rand:hover{background:var(--ice);color:#141414}}.asn-book .asn-rand:active{background:var(--ice);color:#141414}',
'.asn-book .asn-say{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}',
'.asn-book .asn-zone{position:absolute;left:0;right:0;z-index:2;touch-action:pan-y;-webkit-tap-highlight-color:transparent}',
'.asn-book .asn-turn{position:absolute;z-index:4;width:52px;height:52px;font-size:30px;line-height:1;text-align:center;letter-spacing:0;text-shadow:0 0 6px #141414,0 0 6px #141414}@media(hover:hover){.asn-book .asn-turn:not(:disabled):hover{color:var(--blue)}}.asn-book .asn-turn:disabled{opacity:.25;cursor:default;color:#fff}',
'.asn-book .asn-count{position:absolute;z-index:3;transform:translate(-50%,-50%);white-space:nowrap;font-size:14px;line-height:1;color:var(--ice);text-shadow:0 0 5px #141414,0 0 5px #141414;pointer-events:none}',
'.asn-book a.asn-cap{position:absolute;left:0;top:0;z-index:3;height:44px;border:0;display:block;-webkit-user-drag:none}.asn-book a.asn-cap[hidden]{display:none}',
'.asn-book.asn-narrow{min-height:0}.asn-book.asn-narrow .asn-top{left:20px;right:20px;top:26px}',
'.asn-cursor{position:fixed;left:0;top:0;width:160px;height:160px;z-index:2147483647;pointer-events:none;max-width:none;display:none}',
'@media(hover:hover) and (pointer:fine){html.asn-cur,html.asn-cur *{cursor:none!important}}',
'.asn-contact input,.asn-contact textarea{caret-color:#70a8fa}'
].join('\n');

/* ---------- shared: canvas sizing, visibility-aware loop, icosphere ---------- */
function fit(cv) {
  var r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
  var w = Math.max(1, cv.clientWidth || r.width), h = Math.max(1, cv.clientHeight || r.height);
  cv.width = Math.round(w * d); cv.height = Math.round(h * d);
  var x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); return { x: x, w: w, h: h, d: d };
}
function loop(root, frame) {               // runs only while on screen; stops when the element is gone
  var vis = false, id = 0, last = 0;
  function tick(t) { id = 0; if (!root.isConnected) { io.disconnect(); return; } if (!vis) return;
    var dt = Math.min(50, t - (last || t)); last = t; frame(t, dt); id = requestAnimationFrame(tick); }
  var io = new IntersectionObserver(function (e) { vis = e[e.length-1].isIntersecting; last = 0; if (vis && !id) id = requestAnimationFrame(tick); }, { rootMargin: '80px' });
  io.observe(root);
}
var PHI = (1 + Math.sqrt(5)) / 2, N0 = Math.sqrt(1 + PHI * PHI);
var IV = [[-1,PHI,0],[1,PHI,0],[-1,-PHI,0],[1,-PHI,0],[0,-1,PHI],[0,1,PHI],[0,-1,-PHI],[0,1,-PHI],[PHI,0,-1],[PHI,0,1],[-PHI,0,-1],[-PHI,0,1]].map(function (v) { return [v[0]/N0, v[1]/N0, v[2]/N0]; });
var IE = []; (function () { for (var i = 0; i < 12; i++) for (var j = i+1; j < 12; j++) { var a = IV[i], b = IV[j]; if (Math.hypot(a[0]-b[0], a[1]-b[1], a[2]-b[2]) < 1.1) IE.push([i, j]); } })();
function ico(x, cx, cy, r, ax, ay, col, alpha, fill) {
  var ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay);
  var p = IV.map(function (v) { var y = v[1]*ca - v[2]*sa, z = v[1]*sa + v[2]*ca, X = v[0]*cb + z*sb; z = -v[0]*sb + z*cb; var k = 2 / (2 - z*.35); return [cx + X*r*k*.94, cy + y*r*k*.94, z]; });
  if (fill) { var h = hull(p); x.beginPath(); h.forEach(function (q, i) { i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); }); x.closePath(); x.fillStyle = rgba(col, fill); x.fill(); }
  x.beginPath(); IE.forEach(function (e) { x.moveTo(p[e[0]][0], p[e[0]][1]); x.lineTo(p[e[1]][0], p[e[1]][1]); });
  x.strokeStyle = rgba(col, alpha); x.stroke(); return p;
}
function hull(p) { p = p.slice().sort(function (a, b) { return a[0]-b[0] || a[1]-b[1]; });
  function half(q) { var o = []; q.forEach(function (c) { while (o.length > 1) { var a = o[o.length-2], b = o[o.length-1]; if ((b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0]) > 0) break; o.pop(); } o.push(c); }); o.pop(); return o; }
  return half(p).concat(half(p.slice().reverse())); }
/* the 8 px block swaps from the icosphere sketch */
function glitch(g, cv, n) {
  for (var i = 0; i < n; i++) { var b = 8, x = Math.random()*(g.w-b*4)|0, y = Math.random()*(g.h-b*2)|0, w = b*(1+(Math.random()*3|0)), dx = ((Math.random()*3|0)-1)*b, dy = ((Math.random()*3|0)-1)*b;
    if (x+dx < 0 || y+dy < 0) continue;
    g.x.drawImage(cv, x*g.d, y*g.d, w*g.d, b*g.d, x+dx, y+dy, w, b); }
}
function onSize(root, fn) { var ro = new ResizeObserver(function () { if (root.isConnected) fn(); else ro.disconnect(); }); ro.observe(root); fn(); }

/* fast symbol printing: every symbol is drawn once per colour, then stamped */
function printer(px, cols, chars, bold) { var d = Math.min(window.devicePixelRatio || 1, 2), w = Math.ceil(px*1.1), h = Math.ceil(px*1.25), cv = document.createElement('canvas'), at = {};
  cv.width = w*d*chars.length; cv.height = h*d*cols.length; var x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.font = (bold ? 'bold ' : '') + px + 'px "Lab Mono","Courier New",monospace'; x.textAlign = 'center'; x.textBaseline = 'middle';
  cols.forEach(function (c, i) { x.fillStyle = c; for (var k = 0; k < chars.length; k++) x.fillText(chars[k], (k+.5)*w, (i+.5)*h); }); for (var k = 0; k < chars.length; k++) at[chars[k]] = k;
  return function (ctx, ci, ch, X, Y) { var k = at[ch]; if (k === undefined) return; ctx.drawImage(cv, k*w*d, ci*h*d, w*d, h*d, X - w/2, Y - h/2, w, h); }; }
function fontReady(fn) { if (document.fonts && document.fonts.load) document.fonts.load('12px "Lab Mono"').then(fn, fn); else fn(); }
function rnd(a, b) { var n = Math.sin(a*127.1 + b*311.7)*43758.5453; return n - Math.floor(n); }

/* ---------- work that is added in Cargo: every picture on the page = one item, with its link and the text right after it as the name ---------- */
function photo(p, w) { return /^(https?:)?\/\//.test(p) ? p : IMG.replace('/w/400/', '/w/' + w + '/') + p; }
function away(u) { if (!/^(https?:)?\/\//.test(u)) return false; try { return !HOSTS.test(new URL(u, SITE).hostname); } catch (e) { return true; } }
function link(u) { return /^(https?:)?\/\/|^mailto:/.test(u) ? u : SITE + u.replace(/^\/+/, ''); }
function fromPage(root) {
  var box = root.closest('.page_content, projectcontent') || root, out = [], cur = null, outside = false;
  (function walk(n) { for (var c = n.firstChild; c; c = c.nextSibling) {
    if (c.nodeType === 3) { if (cur) cur.t += c.nodeValue; continue; }
    if (c.nodeType !== 1 || /^(STYLE|SCRIPT|CANVAS|SVG)$/i.test(c.tagName) || (c !== root && /(^| )asn(-|$| )/.test(c.className || ''))) continue;
    if (c.tagName === 'IMG') { var u = c.getAttribute('data-src') || c.getAttribute('src') || ''; if (!u || /^data:/.test(u)) continue; var m = u.match(/\/i\/([0-9a-f]{40,}\/[^?#]+)/), a = c.closest('a'), h = a && box.contains(a) ? (a.getAttribute('href') || '').trim() : '';
      cur = { t: '', u: h === '#' ? '' : h, p: m ? m[1] : u, k: +c.getAttribute('height') > +c.getAttribute('width') ? 'tall' : 'wide' }; out.push(cur); if (!root.contains(c)) outside = true; continue; }
    if (cur && /^(BR|DIV|P|LI|H\d)$/.test(c.tagName)) cur.t += ' '; walk(c); } })(box);
  if (!out.length) return null;
  if (outside) (function hide(b) { [].slice.call(b.childNodes).forEach(function (c) { if (c === root) return; if (c.nodeType === 3) c.nodeValue = ''; else if (c.nodeType === 1) { if (c.contains(root)) hide(c); else if (!/^(STYLE|SCRIPT)$/.test(c.tagName)) c.style.display = 'none'; } }); })(box);
  return out.map(function (o) { var t = o.t.replace(/[\uE000-\uF8FF\uFE0E\uFE0F\u200B-\u200D\uFEFF]/g, '').replace(/\s+/g, ' ').trim().replace(/^[>\s]+/, ''); if (!t) t = o.u && !/^(https?:)?\/\//.test(o.u) ? decodeURIComponent(o.u.replace(/^\/+/, '')).replace(/[-_]+/g, ' ') : 'UNTITLED'; return [t.toUpperCase().slice(0, 60), o.u, o.p, o.k]; });
}

/* ============================ 3. PROJECTS ============================ */
function projects(root) {
  var LIST = fromPage(root) || PROJECTS, M = LIST.length, hop = 5;          // the pictures on the Cargo page, or the list in the settings
  while ((function g(a, b) { return b ? g(b, a % b) : a; })(hop, M) > 1) hop++;
  root.classList.add('asn', 'asn-projects'); root.innerHTML = '';
  var cv = el('canvas'); cv.setAttribute('aria-hidden', 'true'); root.append(cv);
  root.append(el('div', 'asn-top', '<h2 class="asn-h">Portfolio</h2><button type="button" class="asn-dice" aria-label="Show me a random project" title="Random project">( ~_0)</button><span class="asn-say" aria-live="polite"></span>'));
  var g, hot = null, BIG = [66, 59, 53, 48, 44, 41, 38, 35, 33], REST = 28, k0 = 1, noise = [], scene = document.createElement('canvas'), sx;   // drawn off screen first, so the noise only copies from it
  var N = LIST.map(function (p, i) {
    var a = el('a', 'asn-n'); if (p[1]) { a.href = link(p[1]); if (away(p[1])) { a.target = '_blank'; a.rel = 'noopener'; } } a.draggable = false;
    var pic = el('span', 'asn-pic'); pic.style.backgroundImage = 'url("' + ((CFG.thumbs && CFG.thumbs[p[1]]) || photo(p[2], 400)) + '")';
    a.append(pic, el('span', 'asn-t', esc(p[0]))); root.append(a);
    var n = { a: a, i: i, x: 0, y: 0, vx: 0, vy: 0, s: 1, r: 30, ph: i*2.399, ax: i, ay: i*1.7, fl: 0, sp: .8 + rnd(i, 3)*.5, side: i % 4 };
    function on() { if (hot && hot !== n) hot.a.classList.remove('on'); hot = n; a.classList.add('on'); }
    function off() { if (hot === n) hot = null; a.classList.remove('on'); }
    a.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') on(); }); a.addEventListener('pointerleave', off);
    a.addEventListener('focus', function () { if (a.matches(':focus-visible')) on(); }); a.addEventListener('blur', off);
    return n;
  });
  var box = {};
  function ceil(n) { return Math.max(box.t*.8, (g.w < 760 ? 84 : 100) + root.asnTop + n.r0*1.2); }                      // stay below the title and the button
  function aim(n) { var q = (n.side + 1 + (Math.random()*3|0)) % 4, u = Math.random(); n.side = q;             // next stop: a random spot on another edge
    n.tx = q === 1 ? box.r : q === 3 ? box.l : box.l + (box.r-box.l)*u; n.ty = q === 0 ? ceil(n) : q === 2 ? box.b : box.t + (box.b-box.t)*u; }
  /* the ( ~_0) button: a random project flies to the centre, always at the same big size */
  var star = null, bag = [], dice = root.querySelector('.asn-dice'), RS = 200, MX = 0, MY = 0;
  function picture(n, big) { if (!(CFG.thumbs && CFG.thumbs[LIST[n.i][1]])) n.a.firstChild.style.backgroundImage = 'url("' + photo(LIST[n.i][2], big ? 1000 : 400) + '")'; }
  function letGo() { if (!star) return; star.a.classList.remove('star'); aim(star); star = null; }
  dice.addEventListener('click', function () { if (!bag.length) { bag = N.slice().sort(function () { return Math.random() - .5; }); if (bag[bag.length-1] === star) bag.unshift(bag.pop()); }   // everyone gets a turn before repeats
    var n = bag.pop(); letGo(); star = n; n.a.classList.add('star'); picture(n, true); root.querySelector('.asn-say').textContent = LIST[n.i][0]; if (still()) draw(0); });
  root.addEventListener('click', function (e) { if (!e.target.closest('a,button')) letGo(); });
  document.addEventListener('keydown', function esc(e) { if (!root.isConnected) document.removeEventListener('keydown', esc); else if (e.key === 'Escape') letGo(); });
  function resize(n, f) { var to = n === star ? RS : n.r0; if (n.r === to) return; n.r += (to - n.r)*f; if (Math.abs(to - n.r) < .3) n.r = to; n.a.style.width = n.a.style.height = (n.r*2).toFixed(1) + 'px'; }
  function lay() {
    var W = root.clientWidth, nar = W < 760, old = g; root.classList.toggle('asn-narrow', nar);
    root.style.height = nar ? Math.max(620, Math.min(820, W*1.85)) + 'px' : '';
    g = fit(cv); scene.width = cv.width; scene.height = cv.height; sx = scene.getContext('2d'); sx.setTransform(g.d, 0, 0, g.d, 0, 0); k0 = Math.max(.56, Math.min(1.12, Math.sqrt(g.w*g.h)/1010))*Math.max(.62, Math.min(1, Math.sqrt(15/M)));
    box = { l: nar ? 34 : 60, r: g.w - (nar ? 34 : 60), t: (nar ? 100 : 118) + root.asnTop, b: g.h - (nar ? 84 : 112) };
    var cols = nar ? 3 : 5;
    RS = Math.min(g.w*(nar ? .36 : .25), g.h*.265); MX = g.w/2; MY = g.h/2 + (nar ? 0 : 14) + root.asnTop*.45;
    N.forEach(function (n, i) { n.r0 = Math.max(nar ? 21 : 24, (i < BIG.length ? BIG[i] : REST)*k0); n.r = n === star ? RS : n.r0; n.a.style.width = n.a.style.height = (n.r*2) + 'px';
      if (!old) { var j = i*hop % M, c = j % cols, w = j / cols | 0, rows = Math.ceil(M/cols); n.x = box.l + (box.r-box.l)*((c + .5 + (rnd(i, 1)-.5)*.5)/cols); n.y = box.t + (box.b-box.t)*((w + .5 + (rnd(i, 2)-.5)*.5)/rows); aim(n); var d = Math.hypot(n.tx-n.x, n.ty-n.y) || 1; n.vx = (n.tx-n.x)/d*.3; n.vy = (n.ty-n.y)/d*.3; }
      else { n.x *= g.w/old.w; n.y *= g.h/old.h; aim(n); } });
    draw(0);
  }
  function grow(n) { return 1.3*Math.max(1.35, (n.r + 24)/n.r); }                          // size of a hovered project
  function step(t, dt) { var f = dt/16.7, sp = .6*Math.max(.62, k0);
    N.forEach(function (n) {
      resize(n, 1 - Math.pow(.88, f)); if (n === star) { var g2 = 1 - Math.pow(.9, f); n.x += (MX - n.x)*g2; n.y += (MY - n.y)*g2; n.vx = n.vy = 0; n.s += (1 - n.s)*g2; n.ax += .003*f; n.ay += .004*f; return; }
      var big = n === hot ? grow(n) : 1 + .055*Math.sin(t/1000*1.15*n.sp + n.ph); n.s += (big - n.s)*Math.min(1, .14*f);
      n.ax += .0035*f*n.sp; n.ay += .0045*f*n.sp; if (n === hot) { n.vx = n.vy = 0; return; }                 // hovered project stands still
      var dx = n.tx-n.x, dy = n.ty-n.y, d = Math.hypot(dx, dy) || 1; if (d < 46) aim(n);
      var v = sp*n.sp; n.vx += (dx/d*v - n.vx)*.012*f + (Math.random()-.5)*.055*f; n.vy += (dy/d*v - n.vy)*.012*f + (Math.random()-.5)*.055*f;
      N.forEach(function (m) { if (m === n) return; var ex = n.x-m.x, ey = n.y-m.y, e = Math.hypot(ex, ey) || 1, min = (n.r*n.s + m.r*m.s)*1.16 + 16; if (e < min) { var p = Math.min(m === star ? 60 : 1e3, min-e)*(m === star ? .009 : .0035)*f*(m.r/(n.r+m.r)*2); n.vx += ex/e*p; n.vy += ey/e*p; } });
      var q = Math.hypot(n.vx, n.vy), mx = v*(star ? 6 : 2.6); if (q > mx) { n.vx *= mx/q; n.vy *= mx/q; }
      n.x = Math.max(box.l*.8, Math.min(g.w - box.l*.8, n.x + n.vx*f)); n.y = Math.max(ceil(n), Math.min(box.b + 14, n.y + n.vy*f)); });
  }
  function draw(t) { var x = sx, T = t/1000, reach = Math.min(470, g.w*.62), segs = []; x.clearRect(0, 0, g.w, g.h); x.fillStyle = C.bg; x.fillRect(0, 0, g.w, g.h); x.lineWidth = 1;
    /* big slow icospheres behind, breathing like in the sketch */
    [[.16,.3,.34,.5],[.52,.62,.46,.35],[.84,.28,.36,.6],[.73,.86,.3,.45],[.3,.88,.26,.7]].forEach(function (b, i) { var R = Math.min(g.w*.8, g.h)*b[2]*(1 + .28*Math.sin(T*b[3] + i*1.9)), p = ico(x, g.w*b[0], g.h*b[1], R, T*.07 + i, T*.09 + i*2, i % 2 ? C.slate : C.blue, i % 2 ? .5 : .32, i % 2 ? .1 : .045); IE.forEach(function (e, k) { segs.push([p[e[0]][0], p[e[0]][1], p[e[1]][0], p[e[1]][1], .5]); }); });
    /* links appear and fade with distance, so nothing pops while projects travel */
    for (var i = 0; i < N.length; i++) for (var j = i+1; j < N.length; j++) { var a = N[i], b = N[j], d = Math.hypot(a.x-b.x, a.y-b.y), al = Math.max(0, 1 - d/reach), lit = (hot && (a === hot || b === hot)) || (star && (a === star || b === star)); if (al <= 0) continue;
      x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.strokeStyle = rgba(lit ? C.white : mix(C.blue, C.ice, .5 + .5*Math.sin(T*.8 + i + j*2)), lit ? Math.min(1, .35 + al) : Math.min(.85, al*1.35)); x.lineWidth = lit ? 1.5 : 1; x.stroke(); if (al > .2) segs.push([a.x, a.y, b.x, b.y, al]);
      if (al > .42 && (i + j) % 3 === 0) { var c = N[(i*3 + j) % N.length]; if (c !== a && c !== b && Math.hypot(c.x-a.x, c.y-a.y) < reach*.8 && Math.hypot(c.x-b.x, c.y-b.y) < reach*.8) { x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.lineTo(c.x, c.y); x.closePath(); x.fillStyle = rgba(j % 2 ? C.slate : C.blue, (al - .42)*(j % 2 ? .5 : .3)); x.fill(); } } }
    x.lineWidth = 1;
    N.forEach(function (n) { if (Math.random() < .003) n.fl = 5; var dim = n.fl > 0 ? .35 : 1; if (n.fl > 0) n.fl--;
      var R = n.r*n.s*(1.22 + .05*Math.sin(T*.9 + n.ph)), q = clamp((n.s - 1.08)/(grow(n) - 1.08), 0, 1), ox = (clamp(n.x, R + 6, Math.max(R + 6, g.w - R - 6)) - n.x)*q, oy = (clamp(n.y, R + 6, g.h - R - 34) - n.y)*q, p = ico(x, n.x + ox, n.y + oy, R, n.ax, n.ay, n === hot || n === star ? C.white : mix(C.blue, C.ice, .5+.5*Math.sin(n.ph)), .85*dim, .1);
      n.a.style.transform = 'translate(' + (n.x - n.r).toFixed(2) + 'px,' + (n.y - n.r).toFixed(2) + 'px)';
      n.a.firstChild.style.transform = 'translate(' + ox.toFixed(1) + 'px,' + oy.toFixed(1) + 'px) scale(' + n.s.toFixed(3) + ')'; n.a.lastChild.style.marginTop = ((n.s*1.2-1)*n.r + 3 + oy) + 'px'; n.a.lastChild.style.marginLeft = ox.toFixed(1) + 'px'; });
    /* noise that lives on the lines: 8 px blocks of line torn out of place + dust, as in the sketch */
    x = g.x; x.drawImage(scene, 0, 0, g.w, g.h);
    function near(X, Y) { for (var i = 0; i < N.length; i++) { var n = N[i], R = n.r*n.s*1.3 + 16; if (Math.abs(X-n.x) < R && Math.abs(Y-n.y) < R) return true; } return false; }   // calm zone around each project
    if (!still() && segs.length) { var want = Math.round(Math.min(414, g.w*g.h/2389));
      for (var u = 0; u < Math.max(3, want/7); u++) { if (noise.length >= want) break; noise.push({ s: Math.random()*segs.length|0, u: Math.random(), w: 8*(1 + (Math.random()*3.4|0)), dx: ((Math.random()*5|0)-2)*4, dy: ((Math.random()*3|0)-1)*8 || 8, l: 3 + (Math.random()*9|0) }); }
      noise = noise.filter(function (q) { var e = segs[q.s]; if (!e || --q.l < 0) return false; var X = (e[0] + (e[2]-e[0])*q.u - q.w/2)|0, Y = (e[1] + (e[3]-e[1])*q.u - 4)|0; if (X < 0 || Y < 0 || X + q.w > g.w || Y + 8 > g.h) return false;
        var A = X + q.dx, B = Y + q.dy; if (!q.ok) { if (near(X + q.w/2, Y + 4) && Math.random() > .05) return false; q.ok = 1; } if (A < 0 || B < 0 || A + q.w > g.w || B + 8 > g.h) return false;
        x.drawImage(scene, A*g.d, B*g.d, q.w*g.d, 8*g.d, X, Y, q.w, 8); x.drawImage(scene, X*g.d, Y*g.d, q.w*g.d, 8*g.d, A, B, q.w, 8); return true; });
      for (var h = 0; h < want*.8; h++) { x.fillStyle = rgba(h % 3 ? C.blue : C.ice, .12 + Math.random()*.4); var hx = Math.random()*g.w, hy = Math.random()*g.h; if (!near(hx, hy)) x.fillRect(hx, hy, h % 6 ? 1.4 : 6, 1.4); }   // loose static everywhere
      for (var v = 0; v < want*1.7; v++) { var e = segs[Math.random()*segs.length|0], w = Math.random(), z = (Math.random() + Math.random() - 1)*15; x.fillStyle = rgba(Math.random() < .5 ? C.blue : C.ice, .25 + e[4]*.6*Math.random()); var L = Math.random() < .25 ? 3 : 1.3; var vx = e[0] + (e[2]-e[0])*w + z, vy = e[1] + (e[3]-e[1])*w + (Math.random()-.5)*15; if (!near(vx, vy)) x.fillRect(vx, vy, L, 1.3); } }
  }
  onSize(root, lay);
  loop(root, function (t, dt) { if (still()) { N.forEach(function (n) { n.s = n === hot && n !== star ? grow(n) : 1; resize(n, 1); if (n === star) { n.x = MX; n.y = MY; } }); draw(0); } else { step(t, dt); draw(t); } });
}

/* ============================ 4. ARCHIVE BOOK ============================ */
function book(root) {
  var LIST = fromPage(root) || ARCHIVE;                        // the pictures on the Cargo page, or the list in the settings
  root.classList.add('asn', 'asn-book'); root.innerHTML = '';
  var cv = el('canvas'); cv.setAttribute('aria-hidden', 'true'); root.append(cv);
  var head = el('div', 'asn-top', '<h2 class="asn-h">Graphic design archive</h2><button type="button" class="asn-rand"><span aria-hidden="true">( ~_0) </span>RANDOM PAGE</button><span class="asn-say" aria-live="polite"></span>'); root.append(head);
  var zone = el('div', 'asn-zone'); root.append(zone);
  var prev = el('button', 'asn-turn', '&lt;'), next = el('button', 'asn-turn', '&gt;'), count = el('div', 'asn-count'); prev.type = next.type = 'button'; prev.setAttribute('aria-label', 'Previous page'); next.setAttribute('aria-label', 'Next page'); root.append(prev, count, next);
  var caps = [0, 1].map(function () { var a = el('a', 'asn-cap'); a.hidden = true; a.draggable = false; root.append(a); return a; });
  var n = LIST.length, S = 40, g, scene = document.createElement('canvas'), sx, nar = null, W = 0, H = 0, cx = 0, cy = 0, leaves = [], pos = 0, noise = [], cache = {}, bag = [], star = 0, lit = {}, hover = 0, peek = 0, capHot = 0, clear = [], drag = null, ready = false, OV = 9, PX = 2.4, PY = 1.7;
  var pics = LIST.map(function () { return null; });

  /* ----- what is printed where: 0 = cover, 1..n = the designs, n+1 = last page, -1 = back of a page (phones show one page at a time) ----- */
  function face(k, back) { var j = nar ? (back ? -1 : k) : (back ? 2*k + 1 : 2*k); return j > n ? n + 1 : j; }
  function total() { return nar ? n + 1 : Math.floor(n/2) + 1; }
  function shown(p) { return nar ? (p ? [face(p, false)] : []) : (p ? [face(p - 1, true), face(p, false)] : []); }
  function posOf(j) { return j < 1 ? 0 : nar ? j : Math.floor((j + 1)/2); }
  function need(j) { if (j < 1 || j > n || pics[j-1]) return; var im = new Image(); pics[j-1] = im; im.decoding = 'async'; im.draggable = false;
    im.onload = function () { im.ok = true; delete cache[j]; delete cache[j + 'c']; if (still()) draw(0); }; im.onerror = function () { im.bad = true; }; im.src = CFG.book && LIST === ARCHIVE ? CFG.book[j-1] : photo(LIST[j-1][2], 1000); }
  function around(p) { for (var d = 0; d < 2; d++) [p + d, p - d].forEach(function (q) { if (q >= 0 && q <= total()) shown(q).forEach(need); }); }

  /* ----- printing one page ----- */
  function area(j) { var m = Math.round(W*.065), cap = nar ? 46 : 50, w = W - m*2, h = H - m - cap, A = LIST[j-1], im = pics[j-1], r = im && im.ok ? im.naturalWidth/im.naturalHeight : A[3] === 'tall' ? .707 : 1.414, iw = Math.min(w, h*r), ih = iw/r; return { x: (W - iw)/2, y: m + (h - ih)/2, w: iw, h: ih }; }
  function mesh(x, w, h, seed, k) { // faint low-poly facets, like the picture on the home page
    var c = 4, r = 4, P = []; for (var a = 0; a <= r; a++) for (var b = 0; b <= c; b++) P.push([w*(b + (b && b < c ? (rnd(seed + a*7 + b, 1) - .5)*.85 : 0))/c, h*(a + (a && a < r ? (rnd(seed + a*3 + b*5, 2) - .5)*.85 : 0))/r]);
    for (a = 0; a < r; a++) for (b = 0; b < c; b++) { var i = a*(c+1) + b, q = [P[i], P[i+1], P[i+c+2], P[i+c+1]]; (rnd(seed + i, 3) > .5 ? [[0,1,2],[0,2,3]] : [[0,1,3],[1,2,3]]).forEach(function (t, u) {
      x.beginPath(); x.moveTo(q[t[0]][0], q[t[0]][1]); x.lineTo(q[t[1]][0], q[t[1]][1]); x.lineTo(q[t[2]][0], q[t[2]][1]); x.closePath(); var z = rnd(seed + i*2 + u, 4); if (z > .45) { x.fillStyle = rgba(z > .72 ? C.slate : C.blue, (z > .72 ? .2 : .1)*k); x.fill(); } x.strokeStyle = rgba(z > .5 ? C.blue : C.ice, .2*k); x.lineWidth = 1; x.stroke(); }); }
  }
  function sheet() { var c = document.createElement('canvas'); c.width = Math.round(W*g.d); c.height = Math.round(H*g.d); var x = c.getContext('2d'); x.setTransform(c.width/W, 0, 0, c.height/H, 0, 0); x.fillStyle = '#17191d'; x.fillRect(0, 0, W, H); return { c: c, x: x }; }
  function tinted(im, w, h) { // the site's blue version of a picture (blend modes, because Safari has no canvas filters)
    var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w*g.d)); c.height = Math.max(1, Math.round(h*g.d)); var x = c.getContext('2d'); x.drawImage(im, 0, 0, c.width, c.height);
    x.globalCompositeOperation = 'saturation'; x.fillStyle = '#808080'; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'multiply'; x.fillStyle = 'rgb(184,210,255)'; x.fillRect(0, 0, c.width, c.height);
    var b = document.createElement('canvas'); b.width = c.width; b.height = c.height; b.getContext('2d').drawImage(c, 0, 0); x.globalCompositeOperation = 'lighter'; x.globalAlpha = .28; x.drawImage(b, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'multiply'; x.fillStyle = 'rgb(232,232,236)'; x.fillRect(0, 0, c.width, c.height); return c; }
  function caption(x, j, on) { var A = LIST[j-1], px = nar ? 13 : 14, y = H - (nar ? 20 : 22), m = Math.round(W*.065); x.font = px + 'px "Lab Mono","Courier New",monospace'; x.textBaseline = 'middle'; x.fillStyle = on ? '#70a8fa' : '#fff'; x.textAlign = 'left';
    var t = '> ' + A[0], num = ('0' + j).slice(-2); while (t.length > 6 && x.measureText(t).width > W - m*2 - 34) t = t.slice(0, -2) + '\u2026'; x.fillText(t, m, y); x.textAlign = 'right'; x.fillStyle = rgba(C.ice, .75); x.fillText(num, W - m, y); }
  function page(j, col) { var key = j + (col ? 'c' : '');
    if (cache[key]) return cache[key].c; var s = sheet(), x = s.x;
    if (j < 0) { mesh(x, W, H, 91, 1.3); }
    else if (j > n) { mesh(x, W, H, 47, 1.5); ico(x, W/2, H*.44, W*.27, .5, .7, C.ice, .9, .12); x.fillStyle = '#17191d'; var px = nar ? 15 : 17; x.font = px + 'px "Lab Mono","Courier New",monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText('THE END ( ^_^)', W/2, H*.83); }
    else { mesh(x, W, H, j*13, 1); var r = area(j), im = pics[j-1]; if (im && im.ok) x.drawImage(col ? im : tinted(im, r.w, r.h), r.x, r.y, r.w, r.h); else { x.fillStyle = 'rgba(20,20,20,.7)'; x.fillRect(r.x, r.y, r.w, r.h); } x.strokeStyle = rgba(C.ice, .6); x.lineWidth = 1; x.strokeRect(r.x, r.y, r.w, r.h); caption(x, j, false); }
    s.t = performance.now(); cache[key] = s; var ks = Object.keys(cache); if (ks.length > 14) { ks.sort(function (a, b) { return cache[a].t - cache[b].t; }); delete cache[ks[0]]; } return s.c;
  }
  var coverS = null;
  function cover(T) { var s = coverS || (coverS = sheet()), x = s.x; x.fillStyle = '#15181d'; x.fillRect(0, 0, W, H); mesh(x, W, H, 5, 1.7); ico(x, W/2, H*.44, W*.31*(1 + .05*Math.sin(T*.7)), T*.16 + .4, T*.21 + .3, C.ice, .95, .16); ico(x, W/2, H*.44, W*.17*(1 + .08*Math.sin(T*.9 + 2)), -T*.2, T*.17, C.blue, .8, .16);
    x.strokeStyle = rgba(C.blue, .7); x.lineWidth = 1; x.beginPath(); [.035, .05].forEach(function (u) { x.moveTo(W*u, 0); x.lineTo(W*u, H); }); x.stroke(); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.textAlign = 'center'; x.font = (nar ? 15 : 17) + 'px "Lab Mono","Courier New",monospace'; x.fillText('ANA SOUTO NEVES', W/2 + W*.02, H*.87); return s.c; }
  function tex(j, T) { return j === 0 ? cover(T) : page(j, lit[j] > .5); }

  /* ----- turning ----- */
  function ease(u) { return u < .5 ? 4*u*u*u : 1 - Math.pow(-2*u + 2, 3)/2; }
  function send(l, to, dur, wait) { l.to = to; if (still()) { l.f = to; l.tw = null; return; } l.tw = { a: l.f, b: to, t: -(wait || 0), d: dur }; }
  function go(p, chosen) { p = clamp(p, 0, total()); var ch = []; leaves.forEach(function (l, k) { var to = k < p ? 1 : 0; if (l.to !== to || (l.f !== to && !l.tw)) ch.push(k); });
    if (p < pos) ch.reverse(); var m = ch.length; ch.forEach(function (k, i) { send(leaves[k], k < p ? 1 : 0, m > 1 ? 760 : 980, i*Math.min(110, 700/m)); });
    pos = p; star = chosen || 0; peek = 0; around(p); label(); if (still()) draw(0); }
  function settled() { return !drag && leaves.every(function (l) { return !l.tw && (l.f < .07 || l.f > .93); }); }
  function label() { var s = shown(pos).filter(function (j) { return j > 0 && j <= n; });
    count.textContent = pos ? s.length ? s.join(' - ') + ' / ' + n : 'THE END' : 'CLICK TO OPEN'; prev.disabled = pos === 0; next.setAttribute('aria-label', pos >= last() ? 'Close the book' : 'Next page');
    root.querySelector('.asn-say').textContent = pos ? s.map(function (j) { return 'Page ' + j + ': ' + LIST[j-1][0]; }).join('. ') : 'The book is closed'; }
  function last() { var p = total(); while (p > 1 && !shown(p).some(function (j) { return j > 0 && j <= n; })) p--; return nar ? p + 1 : p; }
  function flip(d) { var p = pos + d; if (p > last()) p = 0; if (p < 0) return; go(p); }
  prev.addEventListener('click', function () { flip(-1); }); next.addEventListener('click', function () { flip(1); });
  root.querySelector('.asn-rand').addEventListener('click', function () { var cur = shown(pos); if (!bag.length) { for (var i = 1; i <= n; i++) bag.push(i); for (i = n - 1; i > 0; i--) { var r = Math.random()*(i + 1)|0, t = bag[i]; bag[i] = bag[r]; bag[r] = t; } }
    var at = bag.length - 1; while (at > 0 && cur.indexOf(bag[at]) >= 0) at--; var j = bag.splice(at, 1)[0]; go(posOf(j), j); });
  root.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); flip(e.key === 'ArrowRight' ? 1 : -1); } });

  /* ----- grab a page and pull it over, or just click it ----- */
  function at(e) { var r = root.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function spine() { return nar ? cx : cx - (W/2)*(1 - ease(leaves[0].f)); }
  function side(p) { var s = spine(); if (p.y < cy - H/2 || p.y > cy + H/2) return 0; return p.x >= s && p.x <= s + W ? 1 : pos > 0 && !nar && p.x < s && p.x >= s - W ? -1 : 0; }
  zone.addEventListener('pointerdown', function (e) { if (e.button) return; var p = at(e), s = side(p); if (!s) return; drag = { id: e.pointerId, s: s, x0: p.x, y0: p.y, k: -1, moved: false }; try { zone.setPointerCapture(e.pointerId); } catch (x) {} });
  zone.addEventListener('pointermove', function (e) { var p = at(e);
    if (drag && e.pointerId === drag.id) { var dx = p.x - drag.x0; if (!drag.moved) { if (Math.abs(dx) < 7) return; drag.moved = true; peek = 0; star = 0;
        var fwd = nar ? dx < 0 : drag.s > 0, k = fwd ? pos : pos - 1; if (k < 0 || k >= leaves.length || (fwd && pos >= last())) { drag.k = -1; return; } drag.k = k; drag.fwd = fwd; leaves[k].tw = null; drag.f0 = leaves[k].f; around(fwd ? pos + 1 : pos - 1); }
      if (drag.k >= 0) { var u0 = Math.cos(Math.PI*drag.f0), reach = nar ? W*.62 : Math.max(W*.6, Math.abs(drag.x0 - spine())); drag.want = Math.acos(clamp(u0 + dx/reach, -1, 1))/Math.PI; if (still()) leaves[drag.k].f = drag.want; } return; }
    if (e.pointerType === 'touch') return; hover = side(p); var s = spine(); peek = !hover ? 0 : hover > 0 && p.x > s + W*.86 && pos < last() ? 1 : hover < 0 && p.x < s - W*.86 ? -1 : 0; zone.style.cursor = hover ? 'pointer' : ''; });
  function drop(e, off) { if (!drag || e.pointerId !== drag.id) return; var d = drag; drag = null;
    if (!d.moved) { if (off) return; if (d.s > 0) { if (nar && d.x0 < cx + W*.28 && pos > 0) flip(-1); else flip(1); } else flip(-1); return; }
    if (d.k < 0) return; var l = leaves[d.k], done = off ? d.f0 > .5 : d.fwd ? l.f > .22 : l.f > .78, p = done ? d.k + 1 : d.k; l.to = -1; if (p === pos) { send(l, done ? 1 : 0, 420); star = 0; } else go(p); }
  zone.addEventListener('pointerup', function (e) { drop(e, false); }); zone.addEventListener('pointercancel', function (e) { drop(e, true); });
  zone.addEventListener('pointerleave', function () { hover = 0; peek = 0; });
  caps.forEach(function (a, i) { function on() { capHot = i + 1; if (still()) draw(0); } function off() { capHot = 0; if (still()) draw(0); } a.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') { on(); hover = i || nar ? 1 : -1; } }); a.addEventListener('pointerleave', off); a.addEventListener('focus', on); a.addEventListener('blur', off); });

  function lay() {
    var w0 = root.clientWidth, was = nar, cur = ready && pos ? (star || shown(pos)[0]) : 0; nar = w0 < 760; root.classList.toggle('asn-narrow', nar); root.style.height = '';
    var top = head.offsetTop + head.offsetHeight;
    if (nar) { W = Math.min(w0 - 64, 430); H = Math.round(W*1.12); root.style.height = Math.round(top + 34 + H + 64 + (root.asnTop ? 104 : 40)) + 'px'; }
    g = fit(cv); scene.width = cv.width; scene.height = cv.height; sx = scene.getContext('2d'); sx.setTransform(g.d, 0, 0, g.d, 0, 0);
    if (!nar) { var hh = g.h - top - 40 - (root.asnTop ? 122 : 84); H = Math.round(Math.min(hh, (g.w - 200)/2/1.0)); H = Math.max(260, Math.min(H, 640)); W = Math.round(H*1.0); if (W*2 > g.w - 190) { W = Math.round((g.w - 190)/2); H = W; } cx = g.w/2; cy = top + 30 + (g.h - top - 30 - (root.asnTop ? 122 : 84))/2; }
    else { cx = Math.round((g.w - W)/2) - 6; cy = top + 34 + H/2; }
    cache = {}; coverS = null; noise = [];
    if (was !== nar || !ready) { leaves = []; for (var i = 0, m = total(); i < m; i++) leaves.push({ f: 0, to: 0, tw: null }); if (nar) leaves = leaves.slice(0, n + 1); pos = cur ? posOf(cur) : 0; leaves.forEach(function (l, k) { l.f = l.to = k < pos ? 1 : 0; }); drag = null; ready = true; label(); }
    var by = cy + H/2 + (nar ? 18 : 0);
    if (nar) { prev.style.cssText = 'left:' + cx + 'px;top:' + by + 'px'; next.style.cssText = 'left:' + (cx + W - 52) + 'px;top:' + by + 'px'; count.style.cssText = 'left:50%;top:' + (by + 22) + 'px'; }
    else { prev.style.cssText = 'left:' + Math.max(14, cx - W - 84) + 'px;top:' + (cy - 26) + 'px'; next.style.cssText = 'left:' + Math.min(g.w - 66, cx + W + 32) + 'px;top:' + (cy - 26) + 'px'; count.style.cssText = 'left:50%;top:' + (cy + H/2 + 42) + 'px'; }
    zone.style.cssText = 'top:' + (cy - H/2 - 6) + 'px;height:' + (H + 12) + 'px'; if (pos || io) around(pos); draw(0);
  }
  var io = false, more = 0;

  /* ----- drawing ----- */
  function poly(x, p, close) { x.beginPath(); p.forEach(function (q, i) { i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); }); if (close) x.closePath(); }
  function rect(x, a, b, w, h, col, al, fill, segs, k) { if (fill) { x.fillStyle = fill; x.fillRect(a, b, w, h); } x.strokeStyle = rgba(col, al); x.lineWidth = 1; x.strokeRect(a, b, w, h); if (segs) [[a,b,a+w,b],[a+w,b,a+w,b+h],[a,b+h,a+w,b+h],[a,b,a,b+h]].forEach(function (s) { s.push(k || .7); segs.push(s); }); }
  function colour(x, j, X, Y, a) { if (j < 1 || j > n) return; var im = pics[j-1], r = area(j); if (im && im.ok && a > .01) { x.globalAlpha = a; x.drawImage(im, X + r.x, Y + r.y, r.w, r.h); x.globalAlpha = 1; x.strokeStyle = rgba(C.white, a); x.strokeRect(X + r.x, Y + r.y, r.w, r.h); } }
  function turning(x, l, k, s, T, segs) {
    var f = l.f, th = Math.PI*f, up = Math.sin(th), stiff = k === 0, B = stiff ? 0 : (drag && drag.k === k ? -.75 : -1.15)*up*(l.to === 0 && !drag ? -1 : 1), ww = stiff ? W + OV : W, hh = stiff ? H + OV*2 : H, D = W*5.2, X = [s], Z = [0], K = [1], px = 0, pz = 0, i;
    for (i = 0; i < S; i++) { var u = (i + .5)/S, a = clamp(th + B*(u - .42), 0, Math.PI); px += Math.cos(a)*ww/S; pz += Math.sin(a)*ww/S; var q = D/(D - pz); X.push(s + px*q); Z.push(pz); K.push(q); }
    var F = tex(face(k, false), T), R = tex(face(k, true), T), ord = []; for (i = 0; i < S; i++) ord.push(i); if (Z[S] < Z[S>>1]) ord.sort(function (a, b) { return Z[a] - Z[b]; });
    function Y(i, v) { return cy + (v*hh/2)*K[i] - Z[i]*.07; }
    x.fillStyle = 'rgba(8,9,12,' + (.42*up).toFixed(3) + ')'; var far = X[S] - s; x.fillRect(Math.min(s, s + far*1.07), cy - H/2, Math.abs(far*1.07), H);     // shadow on the page below
    ord.forEach(function (i) { var a = X[i], b = X[i+1], fr = b >= a, w = Math.abs(b - a); if (w < .2) return; var t = fr ? F : R, tw = t.width/S, km = (K[i] + K[i+1])/2, h = hh*km, y = cy - h/2 - (Z[i] + Z[i+1])/2*.07, L = Math.floor(Math.min(a, b)*g.d)/g.d; w = Math.ceil(Math.max(a, b)*g.d)/g.d - L;
      if (stiff && !fr) { x.fillStyle = '#15181d'; x.fillRect(L, y, w, h); }
      if (stiff && !fr) { var g0 = OV/ww, u1 = i/S, u2 = (i+1)/S, c1 = 1 - u2*ww/W, c2 = 1 - u1*ww/W; if (c1 >= 0) x.drawImage(t, c1*t.width, 0, Math.max(1, (c2 - c1)*t.width), t.height, L, y + OV*km, w, H*km); }
      else x.drawImage(t, (fr ? i : S - 1 - i)*tw, 0, tw, t.height, L, y, w, h);
      var sl = (Z[i+1] - Z[i])/(ww/S); x.fillStyle = 'rgba(14,16,20,' + (Math.abs(sl)*.5).toFixed(3) + ')'; x.fillRect(L, y, w, h); });
    /* the page as a wire net that follows the curve */
    var al = Math.min(1, up*1.5); x.lineWidth = 1; x.beginPath(); for (i = 0; i < S; i += 5) for (var r = 0; r < 4; r++) { var v = -1 + r*.5, w2 = v + .5, d = (i/5 + r) % 2; x.moveTo(X[i], Y(i, d ? w2 : v)); x.lineTo(X[i+5], Y(i+5, d ? v : w2)); if (r) { x.moveTo(X[i], Y(i, v)); x.lineTo(X[i+5], Y(i+5, v)); } if (i) { x.moveTo(X[i], Y(i, v)); x.lineTo(X[i], Y(i, w2)); } }
    x.strokeStyle = rgba(C.blue, .5*al); x.stroke();
    var edge = []; for (i = 0; i <= S; i++) edge.push([X[i], Y(i, -1)]); for (i = S; i >= 0; i--) edge.push([X[i], Y(i, 1)]); poly(x, edge, true); x.strokeStyle = rgba(mix(C.ice, C.white, al), .75 + .25*al); x.lineWidth = 1 + .4*al; x.stroke(); x.lineWidth = 1;
    if (up > .05) for (i = 0; i < S; i += 5) { segs.push([X[i], Y(i, -1), X[i+5], Y(i+5, -1), 1], [X[i], Y(i, 1), X[i+5], Y(i+5, 1), 1], [X[i], Y(i, -1), X[i], Y(i, 1), .8]); } if (up > .05) segs.push([X[S], Y(S, -1), X[S], Y(S, 1), 1], [X[S], Y(S, -1), X[S], Y(S, 1), 1]);
  }
  function draw(t) { if (!g) return; var x = sx, T = t/1000, segs = [], s = spine(), Lx = s - W, top = cy - H/2, bot = cy + H/2, open = ease(leaves[0].f), quiet = settled() || leaves.every(function (l) { return l.f < .06 || l.f > .94; }); clear = [];
    x.clearRect(0, 0, g.w, g.h); x.fillStyle = C.bg; x.fillRect(0, 0, g.w, g.h); x.lineWidth = 1;
    [[.13,.36,.36,.5],[.88,.3,.34,.6],[.5,.95,.4,.4],[.72,.9,.26,.7],[.3,.1,.24,.45]].forEach(function (b, i) { var R = Math.min(g.w*.8, g.h)*b[2]*(1 + .24*Math.sin(T*b[3] + i*1.9)), p = ico(x, g.w*b[0], g.h*b[1], R, T*.07 + i, T*.09 + i*2, i % 2 ? C.slate : C.blue, i % 2 ? .5 : .32, i % 2 ? .1 : .045); IE.forEach(function (e) { segs.push([p[e[0]][0], p[e[0]][1], p[e[1]][0], p[e[1]][1], .5]); }); });
    /* the book hangs in the network: its corners are tied to drifting points */
    var N = leaves.length, done = leaves.filter(function (l) { return l.f > .5; }).length, rl = Math.min(8, Math.ceil((N - done)*(nar ? .6 : 1.1))), ll = Math.max(0, Math.min(8, Math.ceil(done*1.1)) - 1), bl = nar ? s : s - (W + OV + ll*PX)*open, br = s + W + OV + rl*PX, y0 = top - OV, y1 = bot + OV + rl*PY, pts = [[.03,.24],[.2,.12],[.97,.2],[.8,.13],[.96,.86],[.62,.98],[.04,.8],[.36,.97]].map(function (p, i) { return [g.w*p[0] + 16*Math.sin(T*.5 + i*2), g.h*p[1] + 14*Math.cos(T*.43 + i*1.3)]; });
    [[bl,y0,0,1],[br,y0,2,3],[br,y1,4,5],[bl,y1,6,7]].forEach(function (c, i) { var a = pts[c[2]], b = pts[c[3]]; poly(x, [[c[0], c[1]], a, b], true); x.fillStyle = rgba(i % 2 ? C.blue : C.slate, i % 2 ? .07 : .16); x.fill(); x.strokeStyle = rgba(i % 2 ? C.blue : C.ice, .5); x.stroke(); segs.push([c[0],c[1],a[0],a[1],.8],[c[0],c[1],b[0],b[1],.8],[a[0],a[1],b[0],b[1],.5]); });
    /* boards and the pile of pages on both sides */
    var i;
    rect(x, s, y0, W + OV + rl*PX, H + OV*2 + rl*PY, C.blue, .95, '#15181d', segs, .9);
    if (!nar && leaves[0].f === 1) rect(x, Lx - OV - Math.max(0, ll)*PX, y0, W + OV + Math.max(0, ll)*PX, H + OV*2 + rl*PY, C.blue, .95, '#15181d', segs, .9);
    x.strokeStyle = rgba(C.ice, .55); x.beginPath(); for (i = 1; i <= rl; i++) { x.moveTo(s, bot + i*PY); x.lineTo(s + W + i*PX, bot + i*PY); x.lineTo(s + W + i*PX, top + i*PY); } if (!nar && leaves[0].f === 1) for (i = 1; i <= ll; i++) { x.moveTo(s, bot + i*PY); x.lineTo(Lx - i*PX, bot + i*PY); x.lineTo(Lx - i*PX, top + i*PY); } x.stroke();
    /* the two pages lying flat */
    var rk = 0; while (rk < N && leaves[rk].f > 0) rk++; var lk = N - 1; while (lk >= 0 && leaves[lk].f < 1) lk--;
    var rj = rk < N ? face(rk, false) : n + 1, lj = lk >= 0 && !nar ? face(lk, true) : null, touch = window.matchMedia && matchMedia('(hover: none)').matches, set = settled();
    function flat(j, X, right) { if (j === 0) { x.drawImage(cover(T), X, y0, W + OV, H + OV*2); rect(x, X, y0, W + OV, H + OV*2, C.ice, .9, null, segs, 1); clear.push([X + W*.3, cy - H*.3, X + W*.7, cy + H*.18], [X + W*.2, cy + H*.31, X + W*.84, cy + H*.43]); return; }
      x.drawImage(page(j), X, top, W, H); var want = j <= n && (star === j || (set && !peek && hover === (right ? 1 : -1)) || (set && touch && pos)) ? 1 : 0; lit[j] = (lit[j] || 0) + (want - (lit[j] || 0))*(still() ? 1 : .14); if (star === j && !quiet) lit[j] *= .8; colour(x, j, X, top, lit[j]);
      rect(x, X, top, W, H, C.ice, .8, null, segs, .8); if (j > 0 && j <= n) { var r = area(j); clear.push([X + r.x - 6, top + r.y - 6, X + r.x + r.w + 6, top + r.y + r.h + 6], [X, bot - 44, X + W, bot]); if (capHot && set && (right || nar ? nar ? 1 : 2 : 1) === capHot) { x.save(); x.translate(X, top); x.fillStyle = '#17191d'; x.fillRect(W*.06, H - 34, W*.8, 26); caption(x, j, true); x.restore(); } } }
    flat(rj, s, true);
    if (lj !== null) flat(lj, Lx, false);
    /* spine */
    if (open > .02 || nar) { x.strokeStyle = rgba(C.blue, .55); x.beginPath(); [3, 7, 12].forEach(function (d) { x.moveTo(s + d, top); x.lineTo(s + d, bot); if (lj !== null) { x.moveTo(s - d, top); x.lineTo(s - d, bot); } }); x.stroke(); }
    var mv = []; leaves.forEach(function (l, k) { if (l.f > 0 && l.f < 1) mv.push(k); }); mv.filter(function (k) { return leaves[k].f <= .5; }).reverse().concat(mv.filter(function (k) { return leaves[k].f > .5; })).forEach(function (k) { turning(x, leaves[k], k, s, T, segs); });
    if (mv.some(function (k) { return leaves[k].f > .06 && leaves[k].f < .94; })) clear = [];
    /* corner dots */
    x.fillStyle = '#fff'; [[bl,y0],[br,y0],[br,y1],[bl,y1]].forEach(function (c) { x.beginPath(); x.arc(c[0], c[1], 2.6, 0, 7); x.fill(); }); x.fillStyle = rgba(C.ice, .8); pts.forEach(function (c) { x.beginPath(); x.arc(c[0], c[1], 1.8, 0, 7); x.fill(); });
    static_(x, segs, t);
    var sh = set && pos ? shown(pos) : [], m = Math.round(W*.065); caps.forEach(function (a, i) { var j = sh[i], ok = j > 0 && j <= n && !!LIST[j-1][1]; if (a.hidden === ok) a.hidden = !ok; if (!ok) return; if (a.j !== j) { a.j = j; var A = LIST[j-1], out = away(A[1]); a.href = link(A[1]); if (out) { a.target = '_blank'; a.rel = 'noopener'; } else { a.removeAttribute('target'); } a.setAttribute('aria-label', A[0] + (out ? ', opens in a new tab' : '')); }
      a.style.width = Math.min(W - m*2 - 30, (LIST[j-1][0].length + 2)*(nar ? 9 : 9.6) + 12) + 'px'; a.style.transform = 'translate(' + ((nar || i ? s : Lx) + m - 6) + 'px,' + (bot - 44) + 'px)'; });
  }
  /* torn 8 px blocks and dust along the lines, as in the portfolio; the designs themselves stay readable */
  function near(X, Y) { for (var i = 0; i < clear.length; i++) { var c = clear[i]; if (X > c[0] && X < c[2] && Y > c[1] && Y < c[3]) return true; } return false; }
  function static_(x, segs, t) { x = g.x; x.clearRect(0, 0, g.w, g.h); x.drawImage(scene, 0, 0, g.w, g.h); if (still() || !segs.length) return; var want = Math.round(Math.min(414, g.w*g.h/2389));
    for (var u = 0; u < Math.max(3, want/7); u++) { if (noise.length >= want) break; noise.push({ s: Math.random()*segs.length|0, u: Math.random(), w: 8*(1 + (Math.random()*3.4|0)), dx: ((Math.random()*5|0)-2)*4, dy: ((Math.random()*3|0)-1)*8 || 8, l: 3 + (Math.random()*9|0) }); }
    noise = noise.filter(function (q) { var e = segs[q.s]; if (!e || --q.l < 0) return false; var X = (e[0] + (e[2]-e[0])*q.u - q.w/2)|0, Y = (e[1] + (e[3]-e[1])*q.u - 4)|0, A = X + q.dx, B = Y + q.dy; if (X < 0 || Y < 0 || X + q.w > g.w || Y + 8 > g.h || A < 0 || B < 0 || A + q.w > g.w || B + 8 > g.h) return false; if (near(X + q.w/2, Y + 4) || near(A + q.w/2, B + 4)) return false;
      x.drawImage(scene, A*g.d, B*g.d, q.w*g.d, 8*g.d, X, Y, q.w, 8); x.drawImage(scene, X*g.d, Y*g.d, q.w*g.d, 8*g.d, A, B, q.w, 8); return true; });
    for (var h = 0; h < want*.8; h++) { x.fillStyle = rgba(h % 3 ? C.blue : C.ice, .12 + Math.random()*.4); var hx = Math.random()*g.w, hy = Math.random()*g.h; if (!near(hx, hy)) x.fillRect(hx, hy, h % 6 ? 1.4 : 6, 1.4); }
    for (var v = 0; v < want*1.7; v++) { var e = segs[Math.random()*segs.length|0], w = Math.random(), z = (Math.random() + Math.random() - 1)*15; x.fillStyle = rgba(Math.random() < .5 ? C.blue : C.ice, .25 + e[4]*.6*Math.random()); var L = Math.random() < .25 ? 3 : 1.3, vx = e[0] + (e[2]-e[0])*w + z, vy = e[1] + (e[3]-e[1])*w + (Math.random()-.5)*15; if (!near(vx, vy)) x.fillRect(vx, vy, L, 1.3); } }
  onSize(root, lay);
  if (document.fonts && document.fonts.load) document.fonts.load('14px "Lab Mono"').then(function () { cache = {}; if (g && still()) draw(0); }, function () {});
  loop(root, function (t, dt) { if (!io) { io = true; around(0); around(1); } if (pos && t > more) { more = t + 350; for (var q = 1; q <= n; q++) if (!pics[q-1]) { need(q); break; } }
    leaves.forEach(function (l, k) { if (l.tw) { l.tw.t += dt; var u = clamp(l.tw.t/l.tw.d, 0, 1); if (l.tw.t > 0) l.f = l.tw.a + (l.tw.b - l.tw.a)*ease(u); if (u >= 1) { l.f = l.tw.b; l.tw = null; } }
      else if (drag && drag.k === k && drag.want != null) l.f = clamp(l.f + (drag.want - l.f)*Math.min(1, .3*dt/16.7), .001, .999);
      else if (l.f !== l.to || peek) { var tip = peek > 0 && k === pos ? .05 : peek < 0 && k === pos - 1 ? .95 : l.to; if (tip === 0 || tip === 1) { if (l.to < 0) return; } l.f += (tip - l.f)*Math.min(1, .16*dt/16.7); if (Math.abs(tip - l.f) < .002) l.f = tip; } });
    draw(still() ? 0 : t); });
}


/* ============================ 5. CURSOR ============================ */
function cursor() {
  if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;      // phones and tablets have no cursor
  var kind = CFG.cursor || CURSOR, R = 80, cv = null, x, d, px = 0, py = 0, lx = 0, ly = 0, sp = 0, dir = 0, hot = 0, hotT = 0, down = 0, downT = 0, shown = false, dust = [], idle = 0, rot = 0, last = 0, run = 0, html = document.documentElement;
  var HOT = 'a[href],button:not(:disabled),summary,label,select,[role=button],[onclick],input[type=submit],input[type=checkbox],.image-zoom,[data-gallery-item]', TXT = 'textarea,[contenteditable=true],input:not([type=submit]):not([type=button]):not([type=checkbox]):not([type=radio])';
  function start() { if (cv) return; cv = el('canvas', 'asn-cursor'); cv.setAttribute('aria-hidden', 'true'); d = Math.min(window.devicePixelRatio || 1, 2); cv.width = cv.height = R*2*d; x = cv.getContext('2d'); document.body.append(cv); }
  function show(v) { if (shown === v) return; shown = v; if (cv) cv.style.display = v ? 'block' : 'none'; html.classList.toggle('asn-cur', v); if (v && !run) { last = 0; run = requestAnimationFrame(tick); } }
  var over = null, text = false;
  function feel() { var was = hotT, zone = over && over.closest('.asn-zone'); hotT = !text && over && over.isConnected && (over.closest(HOT) || (zone && zone.style.cursor === 'pointer')) ? 1 : 0;
    if (hotT !== was && kind === 'mix' && !still()) for (var i = 0; i < 12; i++) { var a = Math.random()*6.3, r = 5 + Math.random()*17; dust.push({ x: px + Math.cos(a)*r, y: py + Math.sin(a)*r, w: 4 + Math.random()*7, l: 8 + Math.random()*10 }); } }
  function place(e) { if (e.pointerType === 'touch' || kind === 'none') { show(false); return; } start(); if (!cv.isConnected) document.body.append(cv);
    px = e.clientX; py = e.clientY; idle = 0; cv.style.transform = 'translate(' + (px - R) + 'px,' + (py - R) + 'px)'; var t = e.target && e.target.closest ? e.target : null;
    over = t; text = !!(t && t.closest(TXT)); feel(); show(!(t && t.tagName === 'IFRAME')); }
  addEventListener('pointermove', place, { passive: true, capture: true }); addEventListener('pointerover', place, { passive: true, capture: true });
  addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch') return; downT = 1; down = 1; if (!still()) for (var i = 0; i < 14; i++) { var a = Math.random()*6.3, r = 10 + Math.random()*24; dust.push({ x: px + Math.cos(a)*r, y: py + Math.sin(a)*r, w: Math.random() < .4 ? 7 : 3, l: 10 + Math.random()*10 }); } }, { passive: true, capture: true });
  ['pointerup', 'pointercancel', 'dragend'].forEach(function (k) { addEventListener(k, function () { downT = 0; }, { passive: true, capture: true }); });
  html.addEventListener('pointerleave', function () { show(false); }); addEventListener('blur', function () { downT = 0; show(false); });
  function line(col, a, w) { x.lineWidth = w + 1.8; x.strokeStyle = 'rgba(20,20,20,.75)'; x.stroke(); x.lineWidth = w; x.strokeStyle = rgba(col, a); x.stroke(); }
  function word(s, X, Y, size, col, al) { x.font = size + 'px "Lab Mono","Courier New",monospace'; x.textAlign = al || 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 3; x.strokeStyle = 'rgba(20,20,20,.85)'; x.strokeText(s, X, Y); x.fillStyle = rgba(col, 1); x.fillText(s, X, Y); }
  var ARROW = ['1', '11', '121', '1221', '12221', '122221', '1222221', '12222221', '122222221', '12222111', '121121', '11 1221', '1  121', '    11'];
  var BEAM = ['1111111', '1222221', '1112111', '  121  ', '  121  ', '  121  ', '  121  ', '  121  ', '  121  ', '  121  ', '  121  ', '1112111', '1222221', '1111111'];
  function print(rows, u, X, Y, T, odds, tear) { var tk = still() ? 0 : Math.floor(T*11), bad = !still() && (rnd(tk, 7) < odds || tear);
    for (var pass = 0; pass < 2; pass++) rows.forEach(function (row, r) { var g0 = bad && rnd(tk + (r >> 1)*3, 5) < .34 ? Math.round((rnd(tk + (r >> 1), 9) < .5 ? -1 : 1)*(2 + 2*rnd(r >> 1, tk)))*u : 0;
      for (var c = 0; c < row.length; c++) { var v = row[c]; if (v === ' ') continue; if (!pass) { x.fillStyle = 'rgba(20,20,20,1)'; x.fillRect(X + c*u + g0 - 1.1, Y + r*u - 1.1, u + 2.2, u + 2.2); } else { x.fillStyle = v === '1' ? '#fff' : rgba(g0 ? C.ice : mix(C.blue, C.white, hot*.5), 1); x.fillRect(X + c*u + g0, Y + r*u, u + .25, u + .25); } } }); }
  var K = {
    /* the glitch arrow, which tears open into the icosphere over anything you can click */
    mix: function (T) { if (hot < .4) K.pixel(T); else K.ico(T); },
    /* a small spinning icosphere with a dot exactly where you point */
    ico: function (T) { var r = 13 + hot*7 - down*5 + (still() ? 0 : Math.sin(T*2.2)*.8), col = mix(mix(C.blue, C.ice, .55), C.white, hot), ca = Math.cos(rot*.8 + .4), sa = Math.sin(rot*.8 + .4), cb = Math.cos(rot), sb = Math.sin(rot);
      var p = IV.map(function (v) { var y = v[1]*ca - v[2]*sa, z = v[1]*sa + v[2]*ca, X = v[0]*cb + z*sb; z = -v[0]*sb + z*cb; var k = 2/(2 - z*.35); return [X*r*k*.94, y*r*k*.94]; });
      x.beginPath(); hull(p).forEach(function (q, i) { i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); }); x.closePath(); x.fillStyle = 'rgba(20,20,20,' + (.3 + hot*.5) + ')'; x.fill(); x.fillStyle = rgba(C.blue, .14 + hot*.16); x.fill();
      x.beginPath(); IE.forEach(function (e) { x.moveTo(p[e[0]][0], p[e[0]][1]); x.lineTo(p[e[1]][0], p[e[1]][1]); }); line(col, 1, 1);
      x.beginPath(); x.arc(0, 0, 3.6, 0, 7); x.fillStyle = 'rgba(20,20,20,.85)'; x.fill(); x.beginPath(); x.arc(0, 0, 2.1, 0, 7); x.fillStyle = '#fff'; x.fill(); },
    /* the ( ~_0) face from the random button */
    face: function (T) { var b = !still() && (T % 3.7) < .16, f = down > .5 ? '( >_<)' : hot > .5 ? '( ^_^)' : idle > 5 ? '( -_-)z' : b ? '( ~_-)' : '( ~_0)'; x.beginPath(); x.moveTo(-6, 0); x.lineTo(6, 0); x.moveTo(0, -6); x.lineTo(0, 6); line(C.white, 1, 1.4);
      var z = 13 + hot*1.5, w = f.length*z*.6 + 10, h = z + 9, Y = 9 + (still() ? 0 : Math.sin(T*3)*.7); x.fillStyle = '#141414'; x.fillRect(9, Y, w, h); x.lineWidth = 1; x.strokeStyle = rgba(hot > .5 ? C.white : C.blue, 1); x.strokeRect(9.5, Y + .5, w - 1, h - 1); x.font = z + 'px "Lab Mono","Courier New",monospace'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = rgba(hot > .5 ? C.white : C.ice, 1); x.fillText(f, 14, Y + h/2 + .5); },
    /* a fly made of symbols, for the frog to look at */
    fly: function (T) { var flap = still() ? 0 : Math.floor(T*(sp > .6 || hot > .5 ? 26 : 9)) % 2, b = still() ? 0 : 1 - Math.min(1, sp/4), s = 1 + hot*.35 - down*.15; x.save(); x.translate(Math.sin(T*7)*1.2*b, Math.cos(T*9)*1.2*b); x.rotate(dir + Math.PI/2); x.scale(s, s);
      var w = down > .5 ? ['x', 'x'] : flap ? ['-', '-'] : ['/', '\\'], c = hot > .5 ? C.white : C.blue; word(w[0], -8.5, 1, 19, c); word(w[1], 8.5, 1, 19, c); word('8', 0, 3, 19, C.white);
      [-3.4, 3.4].forEach(function (e) { x.beginPath(); x.arc(e, -6.5, 2.5, 0, 7); x.fillStyle = 'rgba(20,20,20,.9)'; x.fill(); x.beginPath(); x.arc(e, -6.5, 1.6, 0, 7); x.fillStyle = rgba(C.ice, 1); x.fill(); }); x.restore(); },
    /* a pixel arrow that keeps tearing */
    pixel: function (T) { print(ARROW, 1.75 + hot*.25 - down*.15, 0, 0, T, .3 + hot*.45, down > .4 || (kind === 'mix' && hot > .03)); },
    /* and its text cursor, for typing */
    beam: function (T) { print(BEAM, 1.65, -3.5*1.65, -7*1.65, T, .34, down > .4); }
  };
  function tick(t) { run = 0; if (!shown) return; var dt = Math.min(60, t - (last || t)), f = dt/16.7, T = t/1000; last = t; idle += dt/1000; feel();
    var dx = px - lx, dy = py - ly, v = Math.hypot(dx, dy); sp += (v/Math.max(.5, f) - sp)*Math.min(1, .3*f); if (v > 1.5) { var a = Math.atan2(dy, dx), q = Math.atan2(Math.sin(a - dir), Math.cos(a - dir)); dir += q*Math.min(1, .35*f); }
    hot += (hotT - hot)*Math.min(1, .28*f); down += (downT - down)*Math.min(1, .3*f); rot += still() ? 0 : (.016 + hot*.03 + Math.min(.09, sp*.004))*f;
    if (!still() && v > 3) for (var i = 0, m = Math.min(6, v/6); i < m; i++) { var u = Math.random(); dust.push({ x: lx + dx*u + (Math.random() - .5)*9, y: ly + dy*u + (Math.random() - .5)*9, w: Math.random() < .35 ? 7 : 2, l: 10 + Math.random()*18 }); } lx = px; ly = py;
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, R*2, R*2); x.translate(R, R);
    dust = dust.filter(function (p) { p.l -= f; return p.l > 0 && Math.abs(p.x - px) < R && Math.abs(p.y - py) < R; }); dust.forEach(function (p, i) { x.fillStyle = rgba(i % 3 ? C.blue : C.ice, Math.min(1, p.l/9)); x.fillRect(p.x - px, p.y - py, p.w, 1.8); });
    (text ? K.beam : K[kind] || K.mix)(T); run = requestAnimationFrame(tick); }
  CFG.setCursor = function (k) { kind = k; if (k === 'none') show(false); };
}

/* ============================== 2. MAP ============================== */
var RINGS = LAND.split(';').map(function (r) { var v = r.split(',').map(Number), o = [], x = 0, y = 0; for (var i = 0; i < v.length; i += 2) { x += v[i]; y += v[i+1]; o.push([x/100, y/100]); } return o; });
function merc(lat) { return Math.log(Math.tan(Math.PI/4 + lat*Math.PI/360))*180/Math.PI; }
function map(root) {
  root.classList.add('asn', 'asn-map'); root.innerHTML = '';
  var grid = el('div', 'asn-grid'), stage = el('div', 'asn-stage'), cv = el('canvas'), list = el('ol'); cv.setAttribute('aria-hidden', 'true');
  var zoom = el('div', 'asn-zoom', '<button type="button" aria-pressed="true">EUROPE</button><button type="button" aria-pressed="false">NETHERLANDS</button>');
  stage.append(cv, el('div', 'asn-top', '<h2 class="asn-h">Exhibitions</h2>')); grid.append(stage, list); root.append(grid);
  var names = Object.keys(CITIES), P = {}, focus = null, g, view = 0, cam = null;
  names.forEach(function (n, i) { var c = CITIES[n], shows = EXHIBITIONS.filter(function (e) { return e[3] === n; }), b = el('button', 'asn-city ' + c[2], '<span>' + n + '</span>'); b.type = 'button';
    b.setAttribute('aria-label', n + ', ' + shows.length + (shows.length > 1 ? ' exhibitions' : ' exhibition')); stage.append(b);
    P[n] = { n: n, lon: c[1], my: merc(c[0]), b: b, c: shows.length, ph: i*1.9, nl: c[0] > 51 && c[0] < 53.4 && c[1] < 7, x: 0, y: 0 };
    b.addEventListener('pointerenter', function () { set({ city: n }); }); b.addEventListener('pointerleave', function () { if (!b.matches(':focus-visible')) set(null); });
    b.addEventListener('focus', function () { set({ city: n }, true); }); b.addEventListener('blur', function () { set(null); });
    b.addEventListener('click', function () { set({ city: n }, true); }); });
  stage.append(zoom);
  /* the archive box in the corner: press and publications */
  var box = el('button', 'asn-box', '<svg viewBox="0 0 128 128" aria-hidden="true"><path id="asn-ring" fill="none" d="M64 64m-51 0a51 51 0 1 1 102 0a51 51 0 1 1 -102 0"/><text><textPath href="#asn-ring" textLength="318">PUBLICATIONS + PUBLICATIONS + </textPath></text></svg><pre aria-hidden="true">+-------+\n+-------+\n I <b>===</b> I \n I_____I </pre>'); box.type = 'button'; box.setAttribute('aria-label', 'Publications'); box.setAttribute('aria-expanded', 'false');
  var pubs = el('div', 'asn-pubs', '<div class="asn-pubh"><h3>Publications</h3><button type="button" aria-label="Close publications">[x]</button></div><ul>' + PUBLICATIONS.map(function (p) { return '<li><a class="asn-a" target="_blank" rel="noopener" href="' + esc(p[4]) + '"><span class="d">' + esc(p[0]) + ' / ' + esc(p[3]) + '</span><span class="p">' + esc(p[1]) + '</span><span class="w">' + esc(p[2]) + '</span></a></li>'; }).join('') + '</ul>'); pubs.hidden = true;
  stage.append(box, pubs);
  function shelf(open) { pubs.hidden = !open; box.setAttribute('aria-expanded', open); (open ? pubs.querySelector('button') : box).focus({ preventScroll: true }); }
  box.addEventListener('click', function () { shelf(true); }); pubs.querySelector('button').addEventListener('click', function () { shelf(false); });
  root.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pubs.hidden) shelf(false); });
  var LI = EXHIBITIONS.map(function (e) { var li = el('li', '', '<span class="d">' + esc(e[0]) + ' / ' + esc(e[3]) + '</span>' + (e[4] ? '<a class="p asn-a" href="' + SITE + e[4] + '">' + esc(e[1]) + '</a>' : '<span class="p">' + esc(e[1]) + '</span>') + '<span class="w">' + esc(e[2]) + '</span>');
    li.addEventListener('pointerenter', function () { set({ project: e[1], city: e[3], li: li }); }); li.addEventListener('pointerleave', function () { set(null); });
    li.addEventListener('focusin', function () { set({ project: e[1], city: e[3], li: li }); }); li.addEventListener('focusout', function () { set(null); }); list.append(li); return li; });
  function set(f, scroll) { focus = f; root.classList.toggle('has-focus', !!f); var first = null;
    LI.forEach(function (li, i) { var on = !!f && (f.li ? li === f.li : EXHIBITIONS[i][3] === f.city); li.classList.toggle('on', on); if (on && !first) first = li; });
    names.forEach(function (n) { P[n].b.classList.toggle('on', !!f && f.city === n); });
    if (scroll && first && list.scrollHeight > list.clientHeight + 4) list.scrollTo({ top: first.offsetTop - list.offsetTop - 30, behavior: still() ? 'auto' : 'smooth' }); }
  [].forEach.call(zoom.children, function (b, i) { b.addEventListener('click', function () { view = i; [].forEach.call(zoom.children, function (c, j) { c.setAttribute('aria-pressed', j === i); }); if (still()) { cam = goal(); draw(0); } }); });
  function goal() { var q = names.map(function (n) { return P[n]; }).filter(function (p) { return !view || p.nl; }), nar = g.w < 600;
    var x0 = Math.min.apply(0, q.map(function (p) { return p.lon; })), x1 = Math.max.apply(0, q.map(function (p) { return p.lon; })), y0 = Math.min.apply(0, q.map(function (p) { return p.my; })), y1 = Math.max.apply(0, q.map(function (p) { return p.my; }));
    var padL = nar ? 112 : 130, padR = nar ? 88 : 130, padT = (nar ? 110 : 150) + root.asnTop, padB = nar ? 158 : 112, k = Math.min((g.w-padL-padR)/(x1-x0), (g.h-padT-padB)/(y1-y0));
    if (view) k *= .62;                        // keep the country recognisable
    return { k: k, x: padL + (g.w-padL-padR - k*(x1-x0))/2 - k*x0, y: padT + (g.h-padT-padB - k*(y1-y0))/2 + k*y1 }; }
  /* each project's route, in the order it travelled */
  var routes = {}; EXHIBITIONS.slice().reverse().forEach(function (e) { var r = routes[e[1]] = routes[e[1]] || []; if (r[r.length-1] !== e[3]) r.push(e[3]); });
  var land = document.createElement('canvas'), lx = land.getContext('2d', { willReadFrequently: true }), sym = document.createElement('canvas'), sg, put, CW = 9, CH = 11, mouse = null, lastSym = -1e9, lastK = 0;
  stage.addEventListener('pointermove', function (e) { var b = stage.getBoundingClientRect(); mouse = [e.clientX - b.left, e.clientY - b.top]; }); stage.addEventListener('pointerleave', function () { mouse = null; });
  function lay() { root.classList.toggle('asn-narrow', root.clientWidth < 820); g = fit(cv); cam = goal(); var nar = g.w < 600; CW = nar ? 7 : 8.6; CH = nar ? 8.6 : 10.6;
    sym.width = cv.width; sym.height = cv.height; sg = sym.getContext('2d'); sg.setTransform(g.d, 0, 0, g.d, 0, 0);
    put = printer(nar ? 9.5 : 11.5, ['rgba(103,125,145,.66)', 'rgba(112,150,200,.75)', 'rgba(112,168,250,.85)', 'rgba(205,232,246,.95)', '#ffffff', 'rgba(90,120,160,.34)'], '.-:+=oIO@'); lastSym = -1e9; draw(0); }
  /* the land, printed in the same symbols as the frog */
  function symbols(t) { var nx = Math.ceil(g.w/CW), ny = Math.ceil(g.h/CH), T = t/1000; if (land.width !== nx || land.height !== ny) { land.width = nx; land.height = ny; }
    lx.globalCompositeOperation = 'source-over'; lx.fillStyle = '#000'; lx.fillRect(0, 0, nx, ny); lx.globalCompositeOperation = 'lighter'; lx.beginPath();
    RINGS.forEach(function (r) { r.forEach(function (p, i) { var X = (cam.x + p[0]*cam.k)/CW, Y = (cam.y - p[1]*cam.k)/CH; i ? lx.lineTo(X, Y) : lx.moveTo(X, Y); }); lx.closePath(); });
    lx.fillStyle = '#f00'; lx.fill('evenodd'); lx.strokeStyle = '#0f0'; lx.lineWidth = .9; lx.stroke();
    var D = lx.getImageData(0, 0, nx, ny).data; function red(i, j) { return i < 0 || j < 0 || i >= nx || j >= ny ? 1 : D[(j*nx+i)*4] > 110; } function grn(i, j) { return i >= 0 && j >= 0 && i < nx && j < ny && D[(j*nx+i)*4+1] > 105; }
    sg.clearRect(0, 0, g.w, g.h);
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) { var X = (i+.5)*CW, Y = (j+.5)*CH, a = rnd(i, j), wave = 0, ch, c;
      if (mouse) wave = Math.max(wave, 1 - Math.hypot(X-mouse[0], Y-mouse[1])/85);
      if (red(i, j)) { var coast = !red(i-1, j) || !red(i+1, j) || !red(i, j-1) || !red(i, j+1);
        if (coast) { ch = a < .4 ? 'O' : a < .75 ? 'o' : '+'; c = 2; }
        else if (grn(i, j)) { var hz = grn(i-1, j) || grn(i+1, j), vt = grn(i, j-1) || grn(i, j+1); ch = hz && vt ? '+' : hz ? '-' : 'I'; c = 1; }
        else { var m = Math.sin(i*.31 + Math.sin(j*.23)*2) + Math.cos(j*.37 + i*.11) + (rnd(i, j + (T*(.4 + a)|0)*7) - .5)*1.3; ch = m > 1.15 ? '+' : m > .5 ? 'o' : m > -.3 ? '-' : m > -1.1 ? ':' : '.'; c = 0; }
        if (wave > .1) { c = wave > .62 ? 3 : Math.max(c, 2); if (wave > .45 && ch !== 'O') ch = ch === '.' || ch === ':' ? 'o' : ch === '-' ? '=' : 'O'; } }
      else { var s = Math.sin(i*.22 + T*.55 + Math.sin(j*.5 + T*.2)*1.6) + Math.sin(j*.9 - T*.35); if (s < 1.25 && wave < .3) continue; ch = wave > .5 ? '=' : '-'; c = wave > .3 ? 1 : 5; }
      put(sg, c, ch, X, Y); } }
  function draw(t) { var x = g.x, T = t/1000; x.fillStyle = C.bg; x.fillRect(0, 0, g.w, g.h); x.lineJoin = 'round';
    var zooming = Math.abs(cam.k - lastK) > cam.k*.0008; if (zooming || t - lastSym > 85 || !t) { symbols(t); lastSym = t; lastK = cam.k; }
    x.drawImage(sym, 0, 0, g.w, g.h);
    names.forEach(function (n) { var p = P[n], j = still() ? 0 : 1.6; p.x = cam.x + p.lon*cam.k + Math.sin(T*2.1 + p.ph)*j + (Math.random()-.5)*j*.5; p.y = cam.y - p.my*cam.k + Math.cos(T*1.7 + p.ph*2)*j + (Math.random()-.5)*j*.5; });
    var q = names.map(function (n) { return P[n]; }); x.lineWidth = 1;
    q.forEach(function (a, i) { q.slice(i+1).forEach(function (b, j) { x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.strokeStyle = rgba(mix(C.blue, C.ice, .5+.5*Math.sin(T*.8+i*2+j)), focus ? .3 : .8); x.stroke(); }); });
    var tri = [['HAMBURG','LINZ','EINDHOVEN'], ['EINDHOVEN','LINZ','MILAN'], ['LEIDEN','HAMBURG','DORDRECHT']];
    tri.forEach(function (r, i) { if (!P[r[0]] || !P[r[1]] || !P[r[2]]) return; x.beginPath(); r.forEach(function (n, k) { k ? x.lineTo(P[n].x, P[n].y) : x.moveTo(P[n].x, P[n].y); }); x.closePath(); x.fillStyle = rgba(i ? C.blue : C.slate, i ? .1 : .2); x.fill(); });
    if (focus) Object.keys(routes).forEach(function (k) { var r = routes[k]; if (focus.project ? focus.project !== k : r.indexOf(focus.city) < 0) return; x.beginPath(); r.forEach(function (n, i) { i ? x.lineTo(P[n].x, P[n].y) : x.moveTo(P[n].x, P[n].y); }); x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke(); });
    q.forEach(function (p) { var on = focus && focus.city === p.n, r = (5.5 + p.c*1.5)*(on ? 1.5 : 1) * (view ? 1.35 : 1); x.lineWidth = 1; x.beginPath(); x.arc(p.x, p.y, 1.8, 0, 7); x.fillStyle = '#fff'; x.fill(); ico(x, p.x, p.y, r, T*.5 + p.ph, T*.7 + p.ph, on ? C.white : C.ice, .95, on ? .5 : .28);
      var out = p.x < 0 || p.y < 0 || p.x > g.w || p.y > g.h; p.b.style.visibility = out ? 'hidden' : '';
      if (!out) p.b.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)'; });
    if (!still()) glitch(g, cv, 2);
  }
  onSize(root, lay);
  loop(root, function (t, dt) { var w = goal(), f = still() ? 1 : 1 - Math.pow(.9, dt/16.7); cam.k += (w.k-cam.k)*f; cam.x += (w.x-cam.x)*f; cam.y += (w.y-cam.y)*f; draw(t); });
}

/* ========================= 1. CONTACT + FROG ========================= */
/* Ana's frog drawing, shaded. 0 empty, 1-6 dark to light skin, 7 spot, 8 drawn line, 9 eye */
var FW = 163, FH = 135, SKIN = (function (z) { var o = new Uint8Array(FW*FH), k = 0; for (var i = 0; i < z.length; i++) { var c = (z[i] === '~' ? 92 : z.charCodeAt(i)) - 35, n = c % 9 + 1, v = c/9 | 0; while (n--) o[k++] = v; } return o; })("+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++$r+++++++++++++++++#sk+$r++++++++++++++)sm*sl++++++++++++++'n^p%so++++++++++++++&m^QsoZq++++++++++++++$nQ>5>Ss|Yn++++++++++++++#mPG>8>QGp|wm++++++++++++++sk6>RmY|ym+++++++++++++*pum?Sm|ym+++++++++++++*nyl>GYQo|wn+++++++++++++(n{lGPYQo5|un+++++++++++++(m|lGPZRp|n&s++++++++++++#n|tkGQYSs.t5sr++++++++++++#m|ukRZRZsssm++++++++++++m|ulQaYsp`Pm+++++++++++*n|vRaaa]PGm+++++++++++*n|vSaaaZP?m+++++++++++*o|ukRaaaZG7m+++++++++++*p|tkYPaaaYP>5-n+++++++++++*mYl|tkaaaYPG>5.m++++++++++++~Pl{kaaaPG>6.n+++++++++++*~PGlzkaaZb]QG>6.n+++++++++++*]PHmwlaaYdZQG?6/m+++++++++++*^PGQpaa[dQG?7/n+++++++++++)k^Saa`PdG@7/n+++++++++++'n^Saa]RHA80m+++++++++++'n`Pa]d^QHB90n+++++++++++%oaa]f~PHB:0n+++++++++++%nada~f[PHC90n+++++++++++$oafa~d[QHB81o+++++++++++#naYgaaQHC71o+++++++++++oaYPgGRa]QHC70o+++++++++++o`QG?e@IPcaRHC6/q++++++++++)o`PG?=AeR[SIC6.q++++++++++)od~PG>7/;?eGXHD6-nZl++++++++++'oYgYP>54.8>eGXHC7-nZm++++++++++%oYi6416?IXIC6-5mZPGl++++++++++#o[i436>HXQIC6-m[Hm+++++++++*o~i/sm5?HXRHD6,5m[G>m+++++++++(o^i-sqXTIC7,5m[G?m+++++++++&o`g5-na_XPIC6-m~G?m+++++++++$oaZd>7maaZRMD6,5m~G?m+++++++++#oa[PG@6maaYRNC7,5l]G@m++++++++)o`d[PG@6mQa_QHeJC6-m]G@m++++++++(oYgZdZPIAmRa~PH@fIC6-m]H?m++++++++'nZiYdZPIBlHQYd~QGCgIB7,5l^H@m++++++++%n[j]PIBlIPeYPG?<gIB6-m^H@m++++++++$n[jb~PKAlIPeG?616>eJB6-mP]H@m++++++++#n~jb~PKAlJPcG?635@LA7,5lYP]I@m++++++++n]j[QKAmIRG>645?IRGA6-5lQ]I@m+++++++*n^j[PLAmJQG>6/n5?HTG@7-lYP]PI@m+++++++)nYc]hZRMAlJQG?5.pYWG@7-lYP]QI@m+++++++(ne_bSGQNAlJQG?7p^SG?7-5lQ]QI@m+++++++'nYe^PMeKAlJQH>7maZPG@7-lYQ]QI@n++&m++++(mZd]PHCgJAmJQG?6maZPGd6.lR]QJ@m++#q++++&n`QGEgKAlJQGAmQaPf5-mR]QJ@m++s++++%m`PG?8AgKAlJQHAlR_PG>d5.mS~QJ@n+*oYm++++$n_PG>;@GfKAlJRGAlHR]P?8-nVYQJAm+)oYPm++++$m`P><?IbQLAmJQGAlISZPG?7.mXQK@m+(nZPGm++++#n^d8.6?ISL@mJQH@mHUG?7.oHWK@n+&nZP>n++++#n~g505?ITLAlJQH@mISG?8.oLSL?Gn+#pYG5o++++n~i05>HVM@lJcHAlISG>8.pNRNo&skYG>o++++#n~i0>HXL@mHeGAlJQH>7/mYlOQOsqYPG>p++++n]i-mGXQLAlHeH@lM?6/mZm?OMQsmZQGq++++#n]i,nXRM@lIcPH@lM>7.nZPl@OGWaRHr++++#n^Pg-mZPZTYQM@lKQGAlL>6/m[GlAJ@IXSKsk++++$n^P>5d,bnaZQMAlJQGAlL>6.m[PGmF@HUG?sp++++&n^PG>5.bna[QN@lJQH@lL>5.n[PG>lE8?K@sl+%n+++$n^P>6.na~QN@lJQH@mK>5.m~PG>m>=7EGsm)s++*n^PG6/na~QNAlJQGAlK>6,m]PG>Gm<,;,6GQYsss++)n^G>6.na~RNAlJQGAlL>6m]PIn6425>P^ssn++(n^PG6.na~fMAlJQH@lJPG@l^PJn5437>aYr~Pn++'n^G>6.ma[QfN@lJQH@mIQHP`PKp4.o9?a`PGm++'m^PG6.naYQHf?LAlJQGAlJS`QIQsn.5s:>PaZPG>n++%n^P>6.maQG@fBHBlJQGAlJRaWYsssk.8>_G@m++%m^PG>5.m`QGC;D5>lJQH@mIPaYXaYsso06>I>7m++$n]d6.m]QH@=:A6lJcPGAlJP`PITa~Psso/6?8m++$m~g.m~QG?==;mHeGAlG?HQZRGBHRaZRnPssm8.n++#n~h-mYQG?==535mHeH@m@K@<AGR>7VmQn&sm6/n++#n~h,mQG74,643mIcPH@mD:44.5JmQn*r5.n++#n]h,mG>5444/nKQGAm>:444,5>GnQn+$p,o++#n^f6p444,rJQH@m>744/r,6?mRo+$s++#n_PGbAsm43snJQH@n641ssmGmRsk)p++$n_PLPsssqYpKQKo4sp]smQYsk+++&n`PKQaYssm]QnKPLssna_rQYsk+++%n`QGSaaYsk`PHm@OPsoaa_PpP_Pn+++#n`QGSaaaaYPH>mDISaa`P@R~QGpGP~QGm+++#n_PKRaYPYXP5?GaPH?n>:>GRaaY>84-5>QG?p>G[P?n++*n]eCK@G84-6lGQ[P?9n>6/6>GPa]P>544,5@5>pC6n++*n~f=641sS>516n636>QaP>54-s7-5q>7.n++)n]f644,snS>535p4/8?GPG>5-ssl5.n#n6.n++*n[Q>e43srQYP>3so4.6?8ssm5,n%n5-o++)nYRG>542so$oYRG>5,ssr2:>p+#sl&sk++*nQG>54/sp)nYQG>7sssn,8-5>Go+%r(s++*nG>54-sp+$mYPG9>r+sq7.5Hn+&p*q+++n>52sp+(nPG5.5?n++sl?5,l5>GPn++++++(ssp++#mYP5l-5>Hm++)o?5mHPn++++++(ssk++'nPGo6Im++)nG?nHPn++++++(so+++mYPGp5>HPm++)mIoHPn+++++++m+++)mPGr?GPn++(nPGpGQn++++++++++*mYPGsk>GPn++'nPGqGPp++++++++++(mPGn$pGQo++&mQrQr++++++++++$mYPGm&pGQo++%mQGm#nQYp++++++++++$mPGm(oHQn++%nPGm$nPZp++++++++++mYHm)oGPYPn++$nQm$oGRn+++++++++*nPGm+oGQGm++%mQm%o@Gm+++++++++)nYGn+#nGQG>m++$nPGl&o?n+++++++++(nYPGn+$mI?m++$nQl's+++++++++(oYGn+%nG>6m++%mQm'r+++++++++&pYPGn+%n>5,n++%nQl(p+++++++++&qYGn+'m>5n++&nQl*m+++++++++&pZG>n+'m>o++&nQl++++++++++(oZG5n+(r++'nQGl++++++++++&oPY>6n+(r++'oPGl++++++++++&nPG5-n+*p++(oPGl++++++++++&o>5o+++++%nQGl++++++++++'sk+++++&nQ>l++++++++++'s+++++'nP?m++++++++++(p+++++'nPG5n++++++++++++++++*mPG>n+++++++++++++++++mGp+++++++++++++++++#r+++++++++++++++++$q+++++++++++++++++&o+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++$");
var pointer = null; addEventListener('pointermove', function (e) { pointer = [e.clientX, e.clientY]; }, { passive: true });
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function smooth(u) { u = clamp(u, 0, 1); return u*u*(3-2*u); }

function makeFrog() {
  document.querySelectorAll('.asn-frog').forEach(function (n) { n.remove(); });
  var cv = el('canvas', 'asn-frog'); cv.setAttribute('aria-hidden', 'true'); document.body.append(cv);
  var g, put, cw, ch, W, k, home, F = { x: 0, y: 0, rot: 0, sq: 1, air: 0, open: 0, gulp: 0, lid: 0, ex: 0, ey: 0, look: null, on: false, busy: false, cv: cv }, cx = 610, by = 1000;
  function size() { g = fit(cv); var nar = g.w <= 760; W = nar ? Math.min(250, g.w*.66) : Math.min(FROG_WIDTH, g.w*.36, (g.h - 330)*1.2); W = Math.max(190, W); k = W/1225;
    cw = clamp(W/60, 4.4, 7.7); ch = cw*1.3; put = printer(cw*1.72, ['#27466f', '#33609f', '#4480cf', '#5c98ee', '#7db4ff', '#a9d2ff', '#cde8f6', '#ffffff', '#cde8f6'], '.-:=+oIO@', true);
    home = [(nar ? 10 : 24) + 610*k, g.h - (nar ? 58 : 84)]; }
  fontReady(function () { if (g) size(); }); size(); addEventListener('resize', size);
  F.x = -W;                                            // waits outside, on the left
  /* screen <-> drawing. The symbols stay upright on their grid; only the drawing underneath moves */
  function toScreen(u, v) { var a = (u-cx)*k/Math.sqrt(F.sq), b = (v-by)*k*F.sq, c = Math.cos(F.rot), s = Math.sin(F.rot); return [home[0] + F.x + a*c - b*s, home[1] + F.y + a*s + b*c]; }
  F.mouth = function () { return toScreen(870, 205 + F.open*60); }; F.width = function () { return W; }; F.home = function () { return home; };
  function sample(u, v) {                              // what is at this point of the drawing: 0-9, 10 = inside of the mouth
    if (F.air > .01) { if (v > 560) { var l = clamp((v-560)/460, 0, 1), back = smooth((760-u)/420); u += l*F.air*(170*back - 70*(1-back)); v -= l*F.air*46*back; } }  // legs trail in the air
    var a = u-745, b = v-250, r = Math.hypot(a, b);
    if (F.open > .01 && r < 330) { var th = Math.atan2(b, a), t0 = -.31, t1 = 1.45, A = F.open*.62*(1 - smooth((r-255)/75)); if (th > t0 && th < t1) { if (th < t0 + A) return r < 246 - 30*Math.abs((th-t0)/A - .5) ? 10 : 0; var q = t0 + (th-t0-A)*(t1-t0)/(t1-t0-A); u = 745 + Math.cos(q)*r; v = 250 + Math.sin(q)*r; } }
    if (F.gulp > .001) { var dx = u-835, dy = v-318, d = Math.hypot(dx, dy); if (d < 200) { var z = 1 - F.gulp*.5*Math.pow(1 - d/200, 1.1); u = 835 + dx*z; v = 318 + dy*z; } }
    var i = u/8|0, j = v/8|0; return u < 0 || v < 0 || i >= FW || j >= FH ? 0 : SKIN[j*FW+i];
  }
  var RAMP = ['', '.:-', '-:=', '=+-', '+=o', 'o+I', 'oOI', 'O@O', 'O@O', '', ''], COL = [0, 0, 1, 2, 3, 4, 5, 6, 7, 7, 0];
  F.draw = function (t) { var x = g.x; x.clearRect(0, 0, g.w, g.h); if (F.x <= -W*.98 && !F.busy) return;
    var e = toScreen(622, 181), m = F.look || pointer, dx = 0, dy = 0; if (m) { var a = m[0]-e[0], b = m[1]-e[1], q = Math.hypot(a, b) || 1, w = Math.min(1, q/160); dx = a/q*w; dy = b/q*w; }
    F.ex += (dx - F.ex)*.16; F.ey += (dy - F.ey)*.16;                                     // eases, then snaps to the symbol grid
    var e2 = toScreen(797, 131), hop = function (v, m) { return Math.round(clamp(v*1.35, -1, 1)*m); };
    var P1 = [Math.floor(e[0]/cw - .5) + hop(F.ex, 1), Math.round(e[1]/ch - .5 + .35) + hop(F.ey, 1)], P2 = [Math.floor(e2[0]/cw - .5) + hop(F.ex, 1), Math.round(e2[1]/ch - .5)], lid = F.lid, T = t/1000;
    var c = Math.cos(-F.rot), s = Math.sin(-F.rot), R = W*.72, X0 = Math.floor((home[0]+F.x-R)/cw), X1 = Math.ceil((home[0]+F.x+R)/cw), Y0 = Math.floor((home[1]+F.y-W*.98)/ch), Y1 = Math.ceil((home[1]+F.y+W*.3)/ch), sh = Math.sqrt(F.sq);
    X0 = Math.max(0, X0); X1 = Math.min(Math.ceil(g.w/cw), X1); Y0 = Math.max(0, Y0); Y1 = Math.min(Math.ceil(g.h/ch), Y1);
    for (var j = Y0; j < Y1; j++) for (var i = X0; i < X1; i++) { var X = (i+.5)*cw, Y = (j+.5)*ch, px = X-home[0]-F.x, py = Y-home[1]-F.y, u = cx + (px*c - py*s)/k*sh, v = by + (px*s + py*c)/k/F.sq, z = sample(u, v); if (!z) continue;
      if (z < 8 && (sample(u-6, v) === 8 || sample(u+6, v) === 8 || sample(u, v-7) === 8 || sample(u, v+7) === 8)) z = 8;   // keep the drawn line unbroken
     
      x.fillStyle = '#141414'; x.fillRect(X-cw/2-.3, Y-ch/2-.3, cw+.6, ch+.6);                // solid body: nothing shows through the frog
      var n = rnd(i - Math.round((home[0]+F.x)/cw), j - Math.round((home[1]+F.y)/ch)), col = COL[z], chr;
      if (z === 10) { chr = n < .5 ? 'o' : '.'; col = 0; }
      else if (z === 9) { var far = u > 700, ox = far ? 795 : 620, oy = far ? 128 : 183, hh = far ? 32 : 58, top = (v-oy)/hh;
        if (top < -1 + lid*2.1) { chr = '='; col = 5; }                                         // eyelid
        else { var pc = far ? P2 : P1; if (j === pc[1] && (i === pc[0] || i === pc[0] + 1)) { chr = '@'; col = 7; } else { if (n > .3) continue; chr = '.'; col = 1; } } }
      else { if (z < 7) { var br = Math.sin(T*1.7 + u*.012 + v*.01)*.5; z = clamp(Math.round(z + br*.8 + (n-.5)*.9), 1, 6); col = COL[z]; } chr = RAMP[z][n*RAMP[z].length|0]; }
      put(x, col, chr, X, Y); } };
  /* moves */
  var job = 0;
  function play(ms, fn, end) { var id = ++job, t0 = 0; if (still()) { fn(1); if (end) end(); return; } requestAnimationFrame(function f(t) { if (id !== job || !cv.isConnected) return; if (!t0) t0 = t; var u = Math.min(1, (t-t0)/ms); fn(u); if (u < 1) requestAnimationFrame(f); else if (end) end(); }); }
  function arc(from, to, u, H) { F.x = from + (to-from)*u; F.y = -H*4*u*(1-u); F.air = smooth(Math.sin(u*Math.PI)*1.25); F.rot = (to > from ? -1 : 1)*(.34 - .6*u)*Math.sin(Math.min(1, u*1.15)*Math.PI*.96); }
  function rest() { F.x = F.y = F.rot = F.air = 0; F.sq = 1; }
  F.hopIn = function (land) { if (F.on) return; F.on = true; var from = Math.min(-W*1.05, F.x), H = Math.min(g.h*.34, 230);
    play(1120, function (u) { if (u < .7) { arc(from, 0, u/.7, H); F.sq = 1 + .1*Math.sin(u/.7*Math.PI); } else { if (F.on !== 2) { F.on = 2; rest(); if (land) land(home); } var w = (u-.7)/.3; F.sq = 1 - .3*Math.exp(-w*3.4)*Math.cos(w*8.5); } if (u >= 1) rest(); }, null); };
  F.hopOut = function () { if (!F.on) return; F.on = false; play(620, function (u) { F.sq = 1; arc(0, -W*1.25, u, 120); }); };
  F.remove = function () { job++; cv.remove(); removeEventListener('resize', size); };
  return F;
}

function contact(root) {
  root.classList.add('asn', 'asn-contact'); root.innerHTML = '';
  var bg = el('canvas'), inn = el('div', 'asn-in'), id = 'asn' + Math.random().toString(36).slice(2, 7); bg.setAttribute('aria-hidden', 'true'); root.append(bg);
  inn.append(el('div', '', '<h2 class="asn-h">Contact</h2><div class="asn-links"><a class="asn-a" href="mailto:' + EMAIL + '">' + EMAIL + '</a>' + LINKS.map(function (l) { return '<a class="asn-a" target="_blank" rel="noopener" href="' + esc(l[1]) + '">' + l[0] + '</a>'; }).join('') + '</div>'));
  var wrap = el('div', 'asn-formwrap'), form = el('form', '', '<span class="asn-c"></span>' +
    '<label>NAME<input name="name" autocomplete="name" required aria-describedby="' + id + '"></label>' +
    '<label>EMAIL<input name="email" type="email" autocomplete="email" required aria-describedby="' + id + '"></label>' +
    '<label>MESSAGE<textarea name="message" required aria-describedby="' + id + '"></textarea></label>' +
    '<input class="asn-hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<div class="asn-err" role="alert" id="' + id + '"></div><button class="asn-send" type="submit">SEND</button>');
  form.noValidate = true;
  var done = el('div', 'asn-done', '<p tabindex="-1">' + esc(THANKS) + '</p>');
  wrap.append(form, done); inn.append(wrap); root.append(inn);
  var err = form.querySelector('.asn-err'), busy = false, seen = false, frog = makeFrog(), rings = [], g, put, CW = 13, CH = 15;

  /* background */
  function lay() { root.classList.toggle('asn-narrow', root.clientWidth < 760); g = fit(bg); put = printer(12, ['rgba(80,108,145,.34)', 'rgba(112,150,200,.5)', 'rgba(112,168,250,.85)', 'rgba(205,232,246,.95)'], '.-:=+oIO'); back(0); }
  function back(t) { var x = g.x, T = t/1000; x.fillStyle = C.bg; x.fillRect(0, 0, g.w, g.h);
    var R = root.getBoundingClientRect(); rings = rings.filter(function (q) { return t - q[2] < 3800; });
    var nx = Math.ceil(g.w/CW), ny = Math.ceil(g.h/CH), mx = pointer && [pointer[0]-R.left, pointer[1]-R.top];
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) { var X = (i+.5)*CW, Y = (j+.5)*CH, w = 0;
      rings.forEach(function (q) { var a = (t-q[2])/3800, d = Math.hypot(X-q[0], (Y-q[1])*1.9), r = (t-q[2])*.26*q[3]; [0, 46, 92].forEach(function (o, n) { var e = Math.abs(d - r + o); if (r > o && e < 13) w = Math.max(w, (1 - e/13)*(1-a)*(1 - n*.25)); }); });
      if (mx) { var m = Math.hypot(X-mx[0], Y-mx[1]); if (m < 70) w = Math.max(w, .5*(1 - m/70)); }
      var s = Math.sin(i*.19 + T*.42 + Math.sin(j*.45 + T*.17)*1.7) + Math.sin(j*.8 - T*.3 + i*.05) + (rnd(i, j)-.5)*.5;
      if (w > .12) put(x, w > .62 ? 3 : w > .3 ? 2 : 1, w > .62 ? 'O' : w > .4 ? 'o' : w > .25 ? '+' : '-', X, Y); else if (s > .75) put(x, s > 1.5 ? 1 : 0, s > 1.65 ? '=' : s > 1.1 ? '-' : '.', X, Y); } }
  function ripple(p, power) { var R = root.getBoundingClientRect(); rings.push([p[0]-R.left, p[1]-R.top - 14, performance.now(), power || 1]); }
  onSize(root, lay); fontReady(function () { if (g) lay(); }); var lastB = 0; loop(root, function (t) { if (still()) { if (!lastB) { back(0); lastB = 1; } return; } if (t - lastB > 40) { back(t); lastB = t; } });

  /* the frog hops in once the section is on screen, and leaves with it */
  function peek() { if (busy) return; var show = seen && innerWidth > 760; if (show) frog.hopIn(function (h) { ripple(h, 1); }); else frog.hopOut(); }
  var io = new IntersectionObserver(function (e) { seen = e[e.length-1].intersectionRatio > .34; peek(); }, { threshold: [0, .35, .5] }); io.observe(inn);
  var blinkAt = 0, lastF = 0;
  requestAnimationFrame(function live(t) { if (!root.isConnected) { io.disconnect(); frog.remove(); return; } requestAnimationFrame(live); if (t - lastF < 30) return; lastF = t;
    if (!blinkAt) blinkAt = t + 2600; var b = t - blinkAt; if (!frog.sleepy) frog.lid = still() || b < 0 ? .16 : b < 90 ? .16 + .84*b/90 : b < 170 ? 1 : Math.max(.16, 1 - (b-170)/110); if (b > 300) blinkAt = t + 2200 + Math.random()*3600;
    if (!busy) frog.gulp = still() ? 0 : .13 + .13*Math.sin(t/330);                          // throat breathing
    frog.draw(t); });
  form.addEventListener('focusin', function (e) { if (!matchMedia('(hover:hover)').matches) { var r = e.target.getBoundingClientRect(); frog.look = [r.left + r.width/2, r.top]; } });

  function send(data) {
    if (CFG.send) return CFG.send(data);
    var key = window.ASN_FORM_KEY || FORM_KEY; data.access_key = key; if (/PASTE|YOUR-KEY/.test(key)) return Promise.reject(new Error('key'));
    return fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) }).then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error('send'); }); });
  }
  form.addEventListener('input', function (e) { var l = e.target.closest('label'); if (l) { l.classList.remove('asn-bad'); e.target.removeAttribute('aria-invalid'); } err.textContent = ''; });
  form.addEventListener('submit', function (ev) { ev.preventDefault(); if (busy) return; var bad = null;
    ['name', 'email', 'message'].forEach(function (n) { var i = form.querySelector('[name=' + n + ']'), b = !i.value.trim() || !i.checkValidity(); i.closest('label').classList.toggle('asn-bad', b); if (b) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); if (b && !bad) bad = i; });
    if (bad) { err.textContent = bad.type === 'email' && bad.value.trim() ? 'THIS EMAIL ADDRESS LOOKS INCOMPLETE.' : 'PLEASE FILL IN YOUR ' + bad.name.toUpperCase() + '.'; bad.focus(); return; }
    if (form.querySelector('[name=botcheck]').checked) return;
    var v = function (n) { return form.querySelector('[name=' + n + ']').value.trim(); };
    busy = true; err.textContent = ''; form.querySelector('button').blur();
    var req = send({ access_key: FORM_KEY, name: v('name'), email: v('email'), replyto: v('email'), message: v('message'), subject: 'Website message from ' + v('name'), from_name: 'anasoutoneves.com' }).then(function () { return true; }, function () { return false; });
    (still() ? req : eat(req)).then(function (ok) { busy = false; frog.busy = false; frog.look = null; frog.open = 0; frog.sleepy = false; root.classList.remove('is-eaten');
      if (ok) { root.classList.add('is-sent'); form.reset(); done.querySelector('p').focus({ preventScroll: true }); }
      else { form.querySelector('button').focus({ preventScroll: true }); err.innerHTML = 'THE FROG COULD NOT DELIVER THIS ONE. YOUR TEXT IS STILL HERE: TRY AGAIN, OR WRITE TO <a class="asn-a" style="text-decoration:underline" href="mailto:' + EMAIL + '">' + EMAIL.toUpperCase() + '</a>.'; }
      setTimeout(peek, 1100); }); });

  /* tongue out -> grab the form -> swallow. If sending fails, the frog spits it back out. */
  function eat(req) { return new Promise(function (finish) {
    var cv = el('canvas', 'asn-tongue'); cv.setAttribute('aria-hidden', 'true'); document.body.append(cv); var g = fit(cv), waiting = frog.on !== 2; frog.busy = true;
    if (!frog.on) frog.hopIn(function (h) { ripple(h, 1); });
    var R = form.getBoundingClientRect(), result = null; req.then(function (ok) { result = ok; });
    var cell = innerWidth < 760 ? 13 : 16, bits = [], cols = Math.max(4, Math.round(R.width/cell)), rows = Math.max(4, Math.round(R.height/cell)), ins = [].map.call(form.querySelectorAll('input:not(.asn-hp),textarea,button'), function (i) { return i.getBoundingClientRect(); });
    for (var r = 0; r <= rows; r++) for (var c = 0; c <= cols; c++) { var px = R.left + R.width*c/cols, py = R.top + R.height*r/rows, eH = r === 0 || r === rows, eV = c === 0 || c === cols, ch = '';
      if (eH && eV) ch = '+'; else if (eH) ch = '-'; else if (eV) ch = 'I'; else if (ins.some(function (q) { return px > q.left && px < q.right && Math.abs(py - q.bottom) < cell/2; })) ch = '='; else if (Math.random() < .2) ch = '-o+IO'[Math.random()*5|0];
      if (ch) bits.push({ c: ch, x: px, y: py, d: Math.random() }); }
    var phase = 'aim', q0 = 0, mouth, hit;
    function measure() { mouth = frog.mouth(); hit = [clamp(mouth[0] + 60, R.left + 14, R.right - 14), clamp(R.top + R.height*.5, 24, innerHeight - 40)]; if (R.left > mouth[0]) hit[0] = R.left + 8; }
    function ease(u) { return smooth(u); }
    function at(u, tip) { var mx = (mouth[0]+tip[0])/2, my = Math.min(mouth[1], tip[1]) - Math.hypot(tip[0]-mouth[0], tip[1]-mouth[1])*.13, a = 1-u; return [a*a*mouth[0] + 2*a*u*mx + u*u*tip[0], a*a*mouth[1] + 2*a*u*my + u*u*tip[1]]; }
    function tongue(tip, t) { mouth = frog.mouth(); var L = Math.hypot(tip[0]-mouth[0], tip[1]-mouth[1]), n = Math.max(1, Math.round(L/7)), x = g.x; x.font = '14px "Lab Mono",monospace'; x.textAlign = 'center'; x.textBaseline = 'middle';
      for (var i = 0; i <= n; i++) { var u = i/n, p = at(u, tip), w = Math.sin(u*9 - t/45)*3*Math.sin(u*Math.PI); for (var q = -1; q < 2; q++) { x.fillStyle = q ? '#70a8fa' : '#cde8f6'; x.fillText((i + q) % 2 ? '=' : 'o', p[0], p[1] + q*7 + w); } }
      x.fillStyle = '#fff'; x.font = '19px "Lab Mono",monospace'; [[0,0],[-9,-7],[9,-7],[-9,7],[9,7],[0,-13],[0,13],[-14,0],[12,0]].forEach(function (o) { x.fillText('O', tip[0]+o[0], tip[1]+o[1]); }); }
    function sheet(tip, k, al) { var x = g.x; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = Math.max(7, 15*(.45+.55*k)) + 'px "Lab Mono",monospace'; bits.forEach(function (b) { var kk = clamp(k*(1 + (b.d-.5)*.35*(1-k)), 0, 1), X = tip[0] + (b.x-hit[0])*kk, Y = tip[1] + (b.y-hit[1])*kk; x.fillStyle = b.c === '=' ? 'rgba(255,255,255,' + al + ')' : b.c === '-' || b.c === 'I' || b.c === '+' ? 'rgba(112,168,250,' + al + ')' : 'rgba(205,232,246,' + al*.8 + ')'; x.fillText(b.c, X, Y); }); }
    function go(p, t) { phase = p; q0 = t; }
    function lerp(a, b, u) { return [a[0] + (b[0]-a[0])*u, a[1] + (b[1]-a[1])*u]; }
    function tick(t) { if (!q0) q0 = t; var e = t - q0; if (!cv.isConnected) return; if (!root.isConnected) { cv.remove(); return; } g.x.clearRect(0, 0, g.w, g.h); frog.look = [R.left + 30, R.top + R.height*.5];
      if (phase === 'aim') { if (waiting && frog.on !== 2) q0 = t; else { frog.sq = 1 - .07*ease(e/300); if (e > (waiting ? 620 : 320)) { measure(); go('open', t); } } }
      else if (phase === 'open') { frog.sq = 1; frog.gulp = 0; frog.open = ease(e/170); if (e > 190) go('out', t); }
      else if (phase === 'out') { frog.open = 1; var u = ease(e/280); tongue(lerp(frog.mouth(), hit, u), t); if (e > 280) { root.classList.add('is-eaten'); go('grab', t); } }
      else if (phase === 'grab') { sheet(hit, 1, 1); tongue([hit[0] + Math.sin(t/18)*3, hit[1]], t); if (e > 260) go('pull', t); }
      else if (phase === 'pull') { var v = ease(e/620); v = v*v; var tip = lerp(hit, frog.mouth(), v); sheet(tip, 1-.94*v, 1); tongue(tip, t); if (e > 620) go('gulp', t); }
      else if (phase === 'gulp') { frog.open = Math.max(0, 1 - e/110); frog.gulp = (e < 240 ? ease(e/240) : .55 + .45*Math.cos((e-240)/95))*1.05; frog.sleepy = true; frog.lid = e < 700 ? 1 : .16; if (e > 900 && result !== null) { frog.sleepy = false; frog.gulp = .13; if (result) { cv.remove(); ripple(frog.home(), .8); finish(true); return; } go('spit', t); } }
      else if (phase === 'spit') { frog.open = 1; var s = ease(e/520), tp = lerp(frog.mouth(), hit, s); sheet(tp, .06+.94*s, 1); if (e > 560) { cv.remove(); finish(false); return; } }
      requestAnimationFrame(tick); }
    requestAnimationFrame(tick); }); }
}

/* ---------- start, and start again whenever Cargo swaps pages ---------- */
/* on Cargo: fill the page edge to edge, and leave room for the fixed menu at the top */
function settle(n) { var c = n.closest('.content_padding'), col = n.closest('[grid-col]'), nav = (CFG.nav || (window.__cargo_context__ && n.closest('.page_container'))) && !col; n.asnTop = nav ? 54 : 0; n.classList.toggle('asn-nav', !!nav);
  if (c && !col) { var s = getComputedStyle(c); n.style.margin = '-' + s.paddingTop + ' -' + s.paddingRight + ' -' + s.paddingBottom + ' -' + s.paddingLeft; n.style.width = 'calc(100% + ' + s.paddingLeft + ' + ' + s.paddingRight + ')'; if (!n.asnFit) { n.asnFit = 1; addEventListener('resize', function () { if (n.isConnected) settle(n); }); } } }
var kinds = { 'asn-projects': projects, 'asn-map': map, 'asn-contact': contact, 'asn-book': book };
function scan() { Object.keys(kinds).forEach(function (k) { document.querySelectorAll('.' + k).forEach(function (n) { if (n.asnOn || document.readyState === 'loading') return; n.asnOn = true; n.removeAttribute('data-asn-on'); n.removeAttribute('style'); settle(n); kinds[k](n); }); }); }
var st = el('style'); st.textContent = CSS; document.head.append(st);
try { cursor(); } catch (e) {}
var pend = 0; function soon() { if (!pend) pend = setTimeout(function () { pend = 0; scan(); }, 60); }
new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true });
if (document.readyState !== 'loading') scan(); else document.addEventListener('DOMContentLoaded', scan);
})();
