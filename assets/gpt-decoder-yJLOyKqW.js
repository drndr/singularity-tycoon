var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="gd-notes"
     role="img" aria-labelledby="gd-title gd-description">
  <title id="gd-title">Generating text one word at a time</title>
  <desc id="gd-description">The decoder starts with “I took my money” and predicts “to”. It reads the longer sentence to predict “the”, then repeats the process to predict “bank”. Each gold tile becomes part of the next input. Three layers are shown for simplicity.</desc>
  <style>
    .gd-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .gd-notes .gd-heading { font-size: 43px; }
    .gd-notes .gd-note { font: italic 35px Georgia, serif; }
    .gd-notes .gd-layer { font-size: 36px; fill: #264964; }

    /* Three passes, each 28% of the loop. Hold the sentence together before resetting. */
    .gd-pulse { opacity: 0; animation: gd-light 18s ease-in-out var(--delay) infinite; }
    @keyframes gd-light {
      0%, 6%, 28%, 34%, 56%, 62%, 100% { opacity: 0; }
      3%, 31%, 59% { opacity: 1; }
    }
    .gd-to { --delay: 0s; --end: 764px; --reveal: gd-to; }
    .gd-the { --delay: 5.04s; --end: 906px; --reveal: gd-the; }
    .gd-bank { --delay: 10.08s; --end: 1079px; --reveal: gd-bank; }
    /* Match the pencil curves in SVG coordinates, including when the page is zoomed. */
    .gd-word {
      transform: translateX(var(--end));
      animation: gd-across 18s cubic-bezier(.45,.9,.55,1) var(--delay) infinite backwards, var(--reveal) 18s ease-in-out infinite;
    }
    .gd-rise {
      transform: translateY(134px);
      animation: gd-rise 18s cubic-bezier(.45,0,.55,.1) var(--delay) infinite backwards;
    }
    @keyframes gd-across {
      0%, 18% { transform: translateX(399px); }
      27%, 100% { transform: translateX(var(--end)); }
    }
    @keyframes gd-rise {
      0%, 18% { transform: translateY(529px); }
      27%, 100% { transform: translateY(134px); }
    }
    @keyframes gd-to {
      0%, 11%, 100% { opacity: 0; }
      13%, 97% { opacity: 1; }
    }
    @keyframes gd-the {
      0%, 39%, 100% { opacity: 0; }
      41%, 97% { opacity: 1; }
    }
    @keyframes gd-bank {
      0%, 67%, 100% { opacity: 0; }
      69%, 97% { opacity: 1; }
    }
    .gd-route {
      opacity: 0; fill: none; stroke: #a9651c; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round;
      animation: gd-route 18s ease-in-out var(--delay) infinite;
    }
    @keyframes gd-route {
      0%, 13%, 28%, 100% { opacity: 0; }
      17%, 25% { opacity: 1; }
    }
    .gd-still { opacity: 0; }
    [data-motion="reduced"] .gd-notes * { animation: none; }
    [data-motion="reduced"] .gd-notes .gd-still { opacity: 1; }
    @media (prefers-reduced-motion: reduce) {
      svg.gd-notes:root * { animation: none; }
      svg.gd-notes:root .gd-still { opacity: 1; }
    }
  </style>
  <defs>
    <pattern id="gd-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="gd-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="gd-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="gd-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="gd-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="gd-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="gd-input">
      <use href="#gd-tile" transform="translate(85) scale(1 1)"/>
      <use href="#gd-tile" transform="translate(236) scale(1.67 1) rotate(-1)"/>
      <use href="#gd-tile" transform="translate(399) scale(1.27 1) rotate(1)"/>
      <use href="#gd-tile" transform="translate(585) scale(2.07 1)"/>
    </g>
    <g id="gd-gold" filter="url(#gd-pencil)">
      <use href="#gd-tile" y="6" fill="#a07041" opacity=".22"/>
      <use href="#gd-tile" fill="#ffd373" stroke="#a9651c" stroke-width="2"/>
      <use href="#gd-tile" fill="url(#gd-shade)"/>
    </g>
    <path id="gd-box" d="M-187-31 Q-24-34 187-31 Q200-31 200-18 L199 18 Q199 31 186 31 Q18 34-187 31 Q-200 31-200 18 L-200-18 Q-200-30-187-31Z"/>
    <g id="gd-layer-box" filter="url(#gd-pencil)">
      <use href="#gd-box" y="5" fill="#796043" opacity=".23"/>
      <use href="#gd-box" fill="#bad7e6" stroke="#426988" stroke-width="3"/>
      <use href="#gd-box" fill="url(#gd-shade)"/>
    </g>
    <path id="gd-down" d="M0 0L1 30 M-11 19L1 31 13 18" fill="none" stroke="#426988" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Stop the line just under the word row, at the arrowhead. -->
    <path id="gd-first" d="M399 529 C709 529 759 495 764 190"/>
    <path id="gd-second" d="M399 529 C830 529 901 495 906 190"/>
    <path id="gd-third" d="M399 529 C976 529 1073 495 1079 190"/>
    <path id="gd-tip" d="M-15 209L0 190 15 210"/>
    <g id="gd-last-route">
      <use href="#gd-third"/>
      <use href="#gd-tip" x="1079"/>
    </g>
    <g id="gd-last-word">
      <use href="#gd-gold" transform="scale(1.7 1)"/>
      <text y="14">bank</text>
    </g>
  </defs>

  <rect width="1200" height="650" fill="url(#gd-paper)"/>
  <rect width="1200" height="650" fill="url(#gd-grid)"/>
  <g filter="url(#gd-pencil)">
    <path fill="#f3b07b" d="M35 44Q125 37 401 38L393 49 407 57Q230 56 32 62L38 54Z"/>
    <use href="#gd-input" y="140" fill="#a07041" opacity=".22"/>
    <use href="#gd-input" y="134" fill="#fff0d6" stroke="#724728" stroke-width="1.7"/>
    <use href="#gd-input" y="134" fill="url(#gd-shade)"/>
    <use href="#gd-down" x="399" y="188"/>
    <use href="#gd-down" x="399" y="444"/>
    <rect x="822" y="27" width="49" height="34" rx="7" fill="#ffd373" stroke="#a9651c" stroke-width="2"/>
    <path d="M35 588Q530 584 1160 589" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
  </g>
  <text class="gd-heading" x="40" y="55">Generating text</text>
  <text class="gd-note" x="889" y="56">Generated words</text>
  <g text-anchor="middle" transform="translate(0 148)">
    <text x="85">I</text><text x="236">took</text><text x="399">my</text><text x="585">money</text>
  </g>

  <g class="gd-layer" text-anchor="middle">
    <g transform="translate(399 261) rotate(-.5)">
      <use href="#gd-layer-box"/>
      <use href="#gd-box" class="gd-pulse" style="--delay: .28s" fill="#ffdf91"/>
      <text y="12">Decoder layer</text>
    </g>
    <g transform="translate(399 332) rotate(.4)">
      <use href="#gd-layer-box"/>
      <use href="#gd-box" class="gd-pulse" style="--delay: .84s" fill="#ffdf91"/>
      <text y="12">Decoder layer</text>
    </g>
    <g transform="translate(399 403) rotate(-.3)">
      <use href="#gd-layer-box"/>
      <use href="#gd-box" class="gd-pulse" style="--delay: 1.4s" fill="#ffdf91"/>
      <text y="12">Decoder layer</text>
    </g>
  </g>
  <text class="gd-note" x="279" y="540" text-anchor="end">Next word</text>

  <g text-anchor="middle">
    <g class="gd-to">
      <g class="gd-route"><use href="#gd-first"/><use href="#gd-tip" x="764"/></g>
      <g class="gd-word"><g class="gd-rise">
        <use href="#gd-gold" transform="scale(1.14 1)"/>
        <text y="14">to</text>
      </g></g>
    </g>
    <g class="gd-the">
      <g class="gd-route"><use href="#gd-second"/><use href="#gd-tip" x="906"/></g>
      <g class="gd-word"><g class="gd-rise">
        <use href="#gd-gold" transform="scale(1.33 1)"/>
        <text y="14">the</text>
      </g></g>
    </g>
    <g class="gd-bank">
      <use href="#gd-last-route" class="gd-route"/>
      <g class="gd-word"><g class="gd-rise"><use href="#gd-last-word"/></g></g>
    </g>
    <g class="gd-still">
      <use href="#gd-last-route" fill="none" stroke="#a9651c" stroke-width="5"/>
      <use href="#gd-last-word" x="399" y="529"/>
    </g>
  </g>
  <text x="600" y="628" text-anchor="middle" class="gd-note">Each new word becomes part of the next prediction.</text>
  <rect width="1200" height="650" filter="url(#gd-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};