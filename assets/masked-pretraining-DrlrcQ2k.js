var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="mp-notes"
     role="img" aria-labelledby="mp-title mp-description">
  <title id="mp-title">Predicting a hidden word using clues on both sides</title>
  <desc id="mp-description">In “I took my ___ to the bank”, the model predicts “money”. When “bank” changes to “library”, the model predicts “books” instead. The words before the blank stay the same. The probabilities are illustrative.</desc>
  <style>
    .mp-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .mp-notes .mp-heading { font-size: 43px; }
    .mp-notes .mp-note { font: italic 35px Georgia, serif; }
    .mp-notes .mp-chart { font-size: 37px; }

    /* The arrows and question mark repeat for each sentence. The still shows the bank example. */
    .mp-clue { animation: mp-draw 7s ease-in-out infinite; stroke-dasharray: 1; }
    .mp-guess { animation: mp-guess 7s ease-in-out infinite; opacity: 0; }
    .mp-turn { --offset: 0s; }
    .mp-later { --offset: -7s; opacity: 0; }
    .mp-turn, .mp-bars, .mp-percent, .mp-answer, .mp-check {
      animation-duration: 14s;
      animation-delay: var(--offset);
      animation-iteration-count: infinite;
      animation-timing-function: ease-in-out;
    }
    .mp-turn { animation-name: mp-turn; }
    .mp-bars { animation-name: mp-grow; transform-box: fill-box; transform-origin: left center; }
    .mp-percent { animation-name: mp-percent; }
    .mp-answer { animation-name: mp-answer; }
    .mp-check { animation-name: mp-check; stroke-dasharray: 1; }
    @keyframes mp-draw {
      0%, 6% { stroke-dashoffset: 1; }
      26%, 100% { stroke-dashoffset: 0; }
      0%, 92% { opacity: 1; }
      100% { opacity: 0; }
    }
    @keyframes mp-guess {
      0%, 56% { opacity: 1; }
      60%, 97% { opacity: 0; }
      100% { opacity: 1; }
    }
    @keyframes mp-turn {
      0%, 46% { opacity: 1; }
      50%, 96% { opacity: 0; }
      100% { opacity: 1; }
    }
    @keyframes mp-grow {
      0%, 12%, 100% { transform: scaleX(0); }
      22%, 50% { transform: scaleX(1); }
    }
    @keyframes mp-percent {
      0%, 18%, 100% { opacity: 0; }
      22%, 50% { opacity: 1; }
    }
    @keyframes mp-answer {
      0%, 29%, 50%, 100% { opacity: 0; }
      32%, 46% { opacity: 1; }
    }
    @keyframes mp-check {
      0%, 31%, 100% { stroke-dashoffset: 1; }
      35%, 50% { stroke-dashoffset: 0; }
    }
    [data-motion="reduced"] .mp-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.mp-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="mp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="mp-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="mp-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="mp-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="mp-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="mp-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="mp-tiles">
      <use href="#mp-tile" transform="translate(83) scale(.96 1)"/>
      <use href="#mp-tile" transform="translate(227) scale(1.6 1) rotate(-1)"/>
      <use href="#mp-tile" transform="translate(386) scale(1.25 1) rotate(1)"/>
      <use href="#mp-tile" transform="translate(575) scale(2.2 1)"/>
      <use href="#mp-tile" transform="translate(761) scale(1.18 1) rotate(-1)"/>
      <use href="#mp-tile" transform="translate(898) scale(1.25 1)"/>
      <use href="#mp-tile" transform="translate(1065) scale(1.84 1) rotate(.6)"/>
    </g>
    <g id="mp-target" stroke="#a9651c" stroke-width="2">
      <use href="#mp-tile" fill="#ffd373"/><use href="#mp-tile" fill="url(#mp-shade)"/>
    </g>
    <g id="mp-bar">
      <path id="mp-stroke" d="M2-16 Q33-18 83-16 Q103-19 99 4 Q100 18 92 16 Q50 19 1 16Z"/>
      <use href="#mp-stroke" fill="url(#mp-shade)"/>
    </g>
    <path id="mp-tick" pathLength="1" d="M0-1Q7 6 13 16Q26-7 45-20" stroke="#346445"
          fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="8"/>
  </defs>
  <rect width="1200" height="650" fill="url(#mp-paper)"/>
  <rect width="1200" height="650" fill="url(#mp-grid)"/>
  <g filter="url(#mp-pencil)">
    <path fill="#f3b07b" d="M35 46Q125 39 583 40L574 51 587 59Q229 58 32 64L38 56Z"/>
    <path fill="#a8c9dc" d="M36 304Q205 299 461 297L452 308 466 319Q170 318 34 324L40 313Z"/>
    <path d="M36 259Q414 256 1163 260" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
    <use href="#mp-tiles" y="196" fill="#a07041" opacity=".22"/>
    <use href="#mp-tiles" y="190" fill="#fff0d6" stroke="#724728" stroke-width="1.7"/>
    <use href="#mp-tiles" y="190" fill="url(#mp-shade)"/>
    <use href="#mp-target" transform="translate(575 190) scale(2.2 1)"/>
    <path d="M236 339V570" fill="none" stroke="#936444" stroke-width="3"/>
    <g fill="none" stroke="#46799b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
      <path class="mp-clue" pathLength="1" d="M227 131 C268 66 459 61 529 131 L504 127 M529 131 L524 108"/>
      <path class="mp-clue" pathLength="1" d="M1065 131 C981 46 708 54 621 131 L646 127 M621 131 L628 108"/>
    </g>
  </g>
  <text class="mp-heading" x="40" y="56">Predict the hidden word</text>
  <g text-anchor="middle" transform="translate(0 204)">
    <text x="83">I</text><text x="227">took</text><text x="386">my</text>
    <text class="mp-guess" x="575">?</text>
    <text x="761">to</text><text x="898">the</text>
  </g>
  <text class="mp-heading" x="40" y="315">Model predictions</text>
  <text class="mp-note" x="1160" y="315" text-anchor="end">Example probabilities</text>

  <!-- Each percentage point is nine units of pencil stroke. -->
  <g class="mp-turn">
    <text x="1065" y="204" text-anchor="middle">bank</text>
    <g class="mp-chart">
      <g text-anchor="end">
        <text x="209" y="378">money</text>
        <text x="209" y="438">card</text>
        <text x="209" y="498">bag</text>
        <text x="209" y="558">other</text>
      </g>
      <g class="mp-bars" fill="#5487b3">
        <use href="#mp-bar" transform="translate(239 365) scale(7.2 1)"/>
        <use href="#mp-bar" transform="translate(239 425) scale(0.9 1)"/>
        <use href="#mp-bar" transform="translate(239 485) scale(0.45 1)"/>
        <use href="#mp-bar" transform="translate(239 545) scale(0.45 1)"/>
      </g>
      <g class="mp-percent">
        <text x="983" y="378">80%</text>
        <text x="353" y="438">10%</text>
        <text x="308" y="498">5%</text>
        <text x="308" y="558">5%</text>
      </g>
    </g>
    <g class="mp-answer">
      <text x="575" y="204" text-anchor="middle">money</text>
      <use href="#mp-bar" transform="translate(239 365) scale(7.2 1)" fill="#66935f"/>
      <use href="#mp-tick" class="mp-check" x="1100" y="365"/>
    </g>
  </g>

  <g class="mp-turn mp-later">
    <text x="1065" y="204" text-anchor="middle">library</text>
    <g class="mp-chart">
      <g text-anchor="end">
        <text x="209" y="378">books</text>
        <text x="209" y="438">laptop</text>
        <text x="209" y="498">bag</text>
        <text x="209" y="558">other</text>
      </g>
      <g class="mp-bars" fill="#5487b3">
        <use href="#mp-bar" transform="translate(239 365) scale(6.75 1)"/>
        <use href="#mp-bar" transform="translate(239 425) scale(1.35 1)"/>
        <use href="#mp-bar" transform="translate(239 485) scale(0.45 1)"/>
        <use href="#mp-bar" transform="translate(239 545) scale(0.45 1)"/>
      </g>
      <g class="mp-percent">
        <text x="938" y="378">75%</text>
        <text x="398" y="438">15%</text>
        <text x="308" y="498">5%</text>
        <text x="308" y="558">5%</text>
      </g>
    </g>
    <g class="mp-answer">
      <text x="575" y="204" text-anchor="middle">books</text>
      <use href="#mp-bar" transform="translate(239 365) scale(6.75 1)" fill="#66935f"/>
      <use href="#mp-tick" class="mp-check" x="1055" y="365"/>
    </g>
  </g>
  <text x="600" y="620" text-anchor="middle" class="mp-note">Words on both sides help predict the missing word.</text>
  <rect width="1200" height="650" filter="url(#mp-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};