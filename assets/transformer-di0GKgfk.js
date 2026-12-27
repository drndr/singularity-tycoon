var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="tr-notes"
     role="img" aria-labelledby="tr-title tr-description">
  <title id="tr-title">How two networks read “I took my money to the bank”</title>
  <desc id="tr-description">A recurrent layer processes seven words in sequence. A Transformer network can read all seven words in parallel. The thickest example attention arrow connects bank to money, a clue to its meaning.</desc>
  <style>
    .tr-notes { display: block; width: 100%; color: #492e1d; }
    .tr-notes text { fill: currentColor; font: bold 43px 'Fraunces', Georgia, serif; }
    .tr-notes .tr-note { font: italic 35px Georgia, serif; }

    /* Both rows start together. Keep the recurrent steps evenly spaced as the loop changes speed. */
    .tr-step, .tr-pass, .tr-wash, .tr-web, .tr-clue, .tr-detail {
      --cycle: 9s;
      animation-duration: var(--cycle);
      animation-iteration-count: infinite;
      animation-delay: calc(var(--cycle) * var(--step, 0) / 14);
      animation-fill-mode: backwards;
    }
    .tr-step { animation-name: tr-step; opacity: 0; }
    .tr-pass { animation-name: tr-pass; stroke-dasharray: 1; opacity: 0; }
    .tr-wash { animation-name: tr-wash; }
    .tr-web { animation-name: tr-web; stroke-dasharray: 1; }
    .tr-clue { animation-name: tr-clue; stroke-dasharray: 1; }
    .tr-detail { animation-name: tr-detail; }
    @keyframes tr-step {
      0%, 5%, 22%, 100% { opacity: 0; }
      7%, 13% { opacity: 1; }
    }
    @keyframes tr-pass {
      0%, 10% { stroke-dashoffset: 1; }
      13%, 100% { stroke-dashoffset: 0; }
      13% { opacity: 1; }
      19%, 100% { opacity: 0; }
    }
    @keyframes tr-wash {
      0%, 5%, 34%, 100% { opacity: 0; }
      8%, 20% { opacity: .9; }
    }
    @keyframes tr-web {
      0%, 6% { stroke-dashoffset: 1; }
      20%, 100% { stroke-dashoffset: 0; }
      0%, 24% { opacity: 1; }
      38%, 100% { opacity: 0; }
    }
    @keyframes tr-clue {
      0%, 24% { stroke-dashoffset: 1; }
      40%, 100% { stroke-dashoffset: 0; }
      0%, 90% { opacity: 1; }
      99%, 100% { opacity: 0; }
    }
    @keyframes tr-detail {
      0%, 5%, 94%, 100% { opacity: 1; }
      12%, 25% { opacity: .14; }
      41% { opacity: 1; }
    }
    [data-motion="reduced"] .tr-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.tr-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="tr-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="tr-hatch" width="17" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(39)">
      <path d="M1 0L2 23M6 4L5 22M10 0V15M15 0L14 23" stroke="#fff7db" stroke-width="2" opacity=".37"/>
    </pattern>
    <radialGradient id="tr-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <linearGradient id="tr-cream" x2=".12" y2="1">
      <stop stop-color="#fff7e4"/><stop offset="1" stop-color="#f7e3be"/>
    </linearGradient>
    <filter id="tr-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="tr-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <!-- A slightly bowed edge, repeated in both rows. -->
    <path id="tr-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="tr-row">
      <use href="#tr-tile" transform="translate(74) scale(.74 1)"/>
      <use href="#tr-tile" transform="translate(228) scale(1.35 1) rotate(-1)"/>
      <use href="#tr-tile" transform="translate(396) rotate(1)"/>
      <use href="#tr-tile" transform="translate(584) scale(1.75 1)"/>
      <use href="#tr-tile" transform="translate(764) scale(.86 1) rotate(-1)"/>
      <use href="#tr-tile" transform="translate(913) scale(1.11 1)"/>
      <use href="#tr-tile" transform="translate(1091) scale(1.45 1) rotate(.6)"/>
    </g>
    <g id="tr-words" style="font: bold 41px 'Fraunces', Georgia, serif; fill: #432916; text-anchor: middle" transform="translate(0 13)">
      <text x="74">I</text><text x="228">took</text><text x="396">my</text>
      <text x="584">money</text><text x="764">to</text><text x="913">the</text><text x="1091">bank</text>
    </g>
    <path id="tr-arrow" d="M-17 1Q-6-2 15 0 M5-9L16 0 5 9" pathLength="1"/>
    <g id="tr-links">
      <use href="#tr-arrow" x="136"/><use href="#tr-arrow" x="321"/><use href="#tr-arrow" x="471"/>
      <use href="#tr-arrow" x="696"/><use href="#tr-arrow" x="832"/><use href="#tr-arrow" x="994"/>
    </g>
    <path id="tr-focus" d="M1091 469C998 314 668 299 584 465" pathLength="1"/>
    <marker id="tr-tip" viewBox="0 0 16 16" markerWidth="6" markerHeight="6" refX="14" refY="8" orient="auto">
      <path d="M0 0L16 8 0 16 4 8Z" fill="#466f91"/>
    </marker>
  </defs>

  <rect width="1200" height="650" fill="url(#tr-paper)"/>
  <rect width="1200" height="650" fill="url(#tr-grid)"/>
  <g filter="url(#tr-pencil)" stroke-linecap="round" stroke-linejoin="round">
    <path fill="#f3b07b" d="M35 55Q125 47 463 49L451 60 461 68Q229 67 32 73L38 65Z"/>
    <path fill="#a8c9dc" d="M36 292Q205 287 534 285L528 296 539 307Q170 306 34 312L40 301Z"/>
    <path d="M36 237Q414 234 1163 238" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
    <g fill="#a07041" opacity=".22">
      <use href="#tr-row" y="161"/><use href="#tr-row" y="528"/>
    </g>
    <g stroke="#724728" stroke-width="1.7" fill="url(#tr-cream)">
      <use href="#tr-row" y="155"/><use href="#tr-row" y="522"/>
    </g>
    <use href="#tr-links" y="155" stroke="#bf6b40" stroke-width="5" fill="none"/>
    <g transform="translate(0 522)">
      <use href="#tr-tile" transform="translate(584) scale(1.75 1)" fill="#94bad9" stroke="#405878" stroke-width="1.8"/>
      <use href="#tr-tile" transform="translate(1091) scale(1.45 1) rotate(.6)" fill="#ffd16c" stroke="#ab6723" stroke-width="1.8"/>
      <use href="#tr-row" fill="url(#tr-hatch)"/>
    </g>
  </g>
  <g class="tr-detail" filter="url(#tr-pencil)">
    <g fill="none" stroke="#466f91" stroke-width="3.3" opacity=".8" marker-end="url(#tr-tip)">
      <path d="M1091 471C932 298 168 301 75 468"/>
      <path d="M1091 471C940 337 319 319 228 468"/>
      <path d="M1091 471C956 366 474 356 396 468"/>
      <path d="M1091 471C1024 394 800 396 764 468"/>
      <path d="M1091 471C1040 419 943 422 913 468"/>
    </g>
    <use href="#tr-focus" stroke="#386b9f" stroke-width="14" fill="none"/>
    <use href="#tr-focus" stroke="url(#tr-hatch)" stroke-width="13" fill="none"/>
    <path d="M565 438L582 476 617 453 586 458Z" fill="#305c8c"/>
    <circle cx="1091" cy="473" r="11" fill="#ffcc58" stroke="#90501e" stroke-width="3"/>
  </g>
  <path d="M218 614Q279 611 349 605Q366 605 360 620L351 623Z" fill="#35689a"/>

  <g fill="#ee9656" stroke="#ae4e25" stroke-width="2" transform="translate(0 155)">
    <use class="tr-step" href="#tr-tile" transform="translate(74) scale(.74 1)"/>
    <use class="tr-step" href="#tr-tile" transform="translate(228) scale(1.35 1) rotate(-1)" style="--step:1"/>
    <use class="tr-step" href="#tr-tile" transform="translate(396) rotate(1)" style="--step:2"/>
    <use class="tr-step" href="#tr-tile" transform="translate(584) scale(1.75 1)" style="--step:3"/>
    <use class="tr-step" href="#tr-tile" transform="translate(764) scale(.86 1) rotate(-1)" style="--step:4"/>
    <use class="tr-step" href="#tr-tile" transform="translate(913) scale(1.11 1)" style="--step:5"/>
    <use class="tr-step" href="#tr-tile" transform="translate(1091) scale(1.45 1) rotate(.6)" style="--step:6"/>
    <g fill="none" stroke="#833816" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
      <use class="tr-pass" href="#tr-arrow" x="136"/>
      <use class="tr-pass" href="#tr-arrow" x="321" style="--step:1"/>
      <use class="tr-pass" href="#tr-arrow" x="471" style="--step:2"/>
      <use class="tr-pass" href="#tr-arrow" x="696" style="--step:3"/>
      <use class="tr-pass" href="#tr-arrow" x="832" style="--step:4"/>
      <use class="tr-pass" href="#tr-arrow" x="994" style="--step:5"/>
    </g>
  </g>
  <use class="tr-wash" href="#tr-row" y="522" fill="#8bbadc" stroke="#31587b" stroke-width="2" opacity="0"/>
  <g class="tr-web" fill="none" stroke="#467aa8" stroke-width="4" stroke-linecap="round" opacity="0">
    <path pathLength="1" d="M74 473Q269 307 584 473"/>
    <path pathLength="1" d="M228 473Q446 247 913 473"/>
    <path pathLength="1" d="M396 473Q313 363 74 473"/>
    <path pathLength="1" d="M584 473Q412 217 228 473"/>
    <path pathLength="1" d="M764 473Q855 348 1091 473"/>
    <path pathLength="1" d="M913 473Q621 338 396 473"/>
  </g>
  <use class="tr-clue" href="#tr-focus" stroke="#174c82" stroke-width="8" stroke-linecap="round" fill="none" opacity="0"/>
  <use href="#tr-row" y="155" fill="url(#tr-hatch)"/>
  <use href="#tr-words" y="155"/><use href="#tr-words" y="522"/>
  <text x="40" y="65">Recurrent network</text>
  <text x="1160" y="65" text-anchor="end" class="tr-note">One word at a time</text>
  <text x="40" y="303">Transformer network</text>
  <text x="1160" y="303" text-anchor="end" class="tr-note">All words in parallel</text>
  <text x="388" y="626" class="tr-note">Thicker lines show stronger attention.</text>
  <rect width="1200" height="650" filter="url(#tr-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};