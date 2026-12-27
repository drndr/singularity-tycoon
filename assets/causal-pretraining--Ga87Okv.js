var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="cp-notes"
     role="img" aria-labelledby="cp-title cp-description">
  <title id="cp-title">Predicting the next word in “I took my money to the bank”</title>
  <desc id="cp-description">The mask hides the next word and everything after it. After “I took my”, the text reveals “money”. After “I took my money”, the answer is “to”, even though the example model predicted “back” was more likely. These examples show two positions that can be trained in parallel.</desc>
  <style>
    .cp-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .cp-notes .cp-heading { font-size: 43px; }
    .cp-notes .cp-note { font: italic 35px Georgia, serif; }
    .cp-notes .cp-chart { font-size: 37px; }
    /* Each half of the loop examines one position. With no motion the first answer stays visible. */
    .cp-turn { --offset: 0s; }
    .cp-later { --offset: -7s; opacity: 0; }
    .cp-turn, .cp-bars, .cp-answer, .cp-guess, .cp-percent, .cp-check {
      animation-duration: 14s;
      animation-delay: var(--offset);
      animation-iteration-count: infinite;
      animation-timing-function: ease-in-out;
    }
    .cp-turn { animation-name: cp-turn; }
    .cp-bars { animation-name: cp-grow; transform-box: fill-box; transform-origin: left center; }
    .cp-percent { animation-name: cp-percent; }
    .cp-answer { animation-name: cp-answer; }
    .cp-guess { animation-name: cp-guess; opacity: 0; }
    .cp-check { animation-name: cp-check; stroke-dasharray: 1; }
    @keyframes cp-turn {
      0%, 46% { opacity: 1; }
      50%, 96% { opacity: 0; }
      100% { opacity: 1; }
    }
    @keyframes cp-grow {
      0%, 6%, 100% { transform: scaleX(0); }
      17%, 50% { transform: scaleX(1); }
    }
    @keyframes cp-percent {
      0%, 12%, 100% { opacity: 0; }
      17%, 50% { opacity: 1; }
    }
    @keyframes cp-guess {
      0%, 25%, 100% { opacity: 1; }
      28%, 95% { opacity: 0; }
    }
    @keyframes cp-answer {
      0%, 26%, 100% { opacity: 0; }
      30%, 50% { opacity: 1; }
    }
    @keyframes cp-check {
      0%, 29%, 100% { stroke-dashoffset: 1; }
      33%, 50% { stroke-dashoffset: 0; }
    }
    [data-motion="reduced"] .cp-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.cp-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="cp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="cp-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <pattern id="cp-mask" width="13" height="13" patternTransform="rotate(38)" patternUnits="userSpaceOnUse">
      <rect width="13" height="13" fill="#dbd4bf"/>
      <path d="M2 0L3 13M6 3L6 13" stroke="#92876d" stroke-width="2" opacity=".7"/>
    </pattern>
    <radialGradient id="cp-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="cp-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="cp-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="cp-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="cp-tiles">
      <use href="#cp-tile" transform="translate(90) scale(1.04 1)"/>
      <use href="#cp-tile" transform="translate(245) scale(1.66 1) rotate(-1)"/>
      <use href="#cp-tile" transform="translate(412) scale(1.27 1) rotate(1)"/>
      <use href="#cp-tile" transform="translate(598) scale(2.06 1)"/>
      <use href="#cp-tile" transform="translate(785) scale(1.26 1) rotate(-1)"/>
      <use href="#cp-tile" transform="translate(935) scale(1.32 1)"/>
      <use href="#cp-tile" transform="translate(1092) scale(1.42 1) rotate(.6)"/>
    </g>
    <g id="cp-target" stroke="#a9651c" stroke-width="2">
      <use href="#cp-tile" fill="#ffd373"/><use href="#cp-tile" fill="url(#cp-shade)"/>
    </g>
    <g id="cp-bar">
      <path id="cp-stroke" d="M2-16 Q33-18 83-16 Q103-19 99 4 Q100 18 92 16 Q50 19 1 16Z"/>
      <use href="#cp-stroke" fill="url(#cp-shade)"/>
    </g>
    <path id="cp-tick" class="cp-check" pathLength="1" d="M0-1Q7 6 13 16Q26-7 45-20" stroke="#346445"
          fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="8"/>
  </defs>
  <rect width="1200" height="650" fill="url(#cp-paper)"/>
  <rect width="1200" height="650" fill="url(#cp-grid)"/>
  <g filter="url(#cp-pencil)">
    <path fill="#f3b07b" d="M35 55Q125 47 525 49L517 60 529 68Q229 67 32 73L38 65Z"/>
    <path fill="#a8c9dc" d="M36 271Q205 266 461 264L452 275 466 286Q170 285 34 291L40 280Z"/>
    <path d="M36 227Q414 224 1163 228" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
    <use href="#cp-tiles" y="156" fill="#a07041" opacity=".22"/>
    <use href="#cp-tiles" y="150" fill="#fff0d6" stroke="#724728" stroke-width="1.7"/>
    <g fill="url(#cp-mask)" stroke="#877151" stroke-width="1.5">
      <rect x="866" y="36" width="56" height="32" rx="6"/>
      <use href="#cp-tile" transform="translate(935 150) scale(1.32 1)"/>
      <use href="#cp-tile" transform="translate(1092 150) scale(1.42 1) rotate(.6)"/>
    </g>
    <use href="#cp-tiles" y="150" fill="url(#cp-shade)"/>
    <path d="M236 314V567" fill="none" stroke="#936444" stroke-width="3"/>
  </g>
  <text class="cp-heading" x="40" y="65">Predict the next word</text>
  <text class="cp-note" x="938" y="64">Hidden words</text>
  <g text-anchor="middle" transform="translate(0 164)">
    <text x="90">I</text><text x="245">took</text><text x="412">my</text>
  </g>
  <text class="cp-heading" x="40" y="282">Model predictions</text>
  <text class="cp-note" x="1160" y="282" text-anchor="end">Example probabilities</text>

  <!-- Each unit of probability is 14 units of pencil stroke. -->
  <g class="cp-turn">
    <g filter="url(#cp-pencil)">
      <use href="#cp-target" transform="translate(598 150) scale(2.06 1)"/>
      <use href="#cp-tile" transform="translate(785 150) scale(1.26 1) rotate(-1)" fill="url(#cp-mask)" stroke="#877151" stroke-width="1.5"/>
    </g>
    <text class="cp-guess" x="598" y="164" text-anchor="middle">?</text>
    <g class="cp-chart">
      <g text-anchor="end">
        <text x="209" y="353">money</text><text x="209" y="418">time</text>
        <text x="209" y="483">bag</text><text x="209" y="548">other</text>
      </g>
      <g class="cp-bars" fill="#5487b3" transform="translate(0)">
        <use href="#cp-bar" transform="translate(239 340) scale(6.3 1)"/>
        <use href="#cp-bar" transform="translate(239 405) scale(3.5 1)"/>
        <use href="#cp-bar" transform="translate(239 470) scale(2.1 1)"/>
        <use href="#cp-bar" transform="translate(239 535) scale(2.1 1)"/>
      </g>
      <g class="cp-percent">
        <text x="893" y="353">45%</text><text x="613" y="418">25%</text>
        <text x="473" y="483">15%</text><text x="473" y="548">15%</text>
      </g>
    </g>
    <g class="cp-answer">
      <text x="598" y="164" text-anchor="middle">money</text>
      <use href="#cp-bar" transform="translate(239 340) scale(6.3 1)" fill="#66935f"/>
      <use href="#cp-tick" x="1008" y="339"/>
    </g>
  </g>

  <g class="cp-turn cp-later">
    <text x="598" y="164" text-anchor="middle">money</text>
    <use href="#cp-target" transform="translate(785 150) scale(1.26 1) rotate(-1)"/>
    <text class="cp-guess" x="785" y="164" text-anchor="middle">?</text>
    <g class="cp-chart">
      <g text-anchor="end">
        <text x="209" y="353">back</text><text x="209" y="418">to</text>
        <text x="209" y="483">out</text><text x="209" y="548">other</text>
      </g>
      <g class="cp-bars" fill="#5487b3">
        <use href="#cp-bar" transform="translate(239 340) scale(5.6 1)"/>
        <use href="#cp-bar" transform="translate(239 405) scale(4.2 1)"/>
        <use href="#cp-bar" transform="translate(239 470) scale(2.1 1)"/>
        <use href="#cp-bar" transform="translate(239 535) scale(2.1 1)"/>
      </g>
      <g class="cp-percent">
        <text x="823" y="353">40%</text><text x="683" y="418">30%</text>
        <text x="473" y="483">15%</text><text x="473" y="548">15%</text>
      </g>
    </g>
    <g class="cp-answer">
      <text x="785" y="164" text-anchor="middle">to</text>
      <use href="#cp-bar" transform="translate(239 405) scale(4.2 1)" fill="#66935f"/>
      <use href="#cp-tick" x="798" y="404"/>
    </g>
  </g>
  <text x="600" y="620" text-anchor="middle" class="cp-note">The text itself gives us the answer.</text>
  <rect width="1200" height="650" filter="url(#cp-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};