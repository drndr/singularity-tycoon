var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="be-notes"
     role="img" aria-labelledby="be-title be-description">
  <title id="be-title">Classifying a movie review with a BERT-style encoder</title>
  <desc id="be-description">Each word can attend to words on both sides. Three encoder layers light up in sequence, then a classifier labels “The movie was really good” as positive. When “really” changes to “not”, the link to “good” strengthens and the classifier labels the review negative.</desc>
  <style>
    .be-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .be-notes .be-heading { font-size: 43px; }
    .be-notes .be-note { font: italic 35px Georgia, serif; }
    .be-notes .be-stack { font-size: 36px; fill: #294c3a; }

    /* Each review gets the same eight-second pass. Reduced motion shows “not good”. */
    .be-scene { animation: be-scene 16s ease-in-out infinite; }
    .be-positive { opacity: 0; }
    .be-negative { animation-delay: -8s; }
    @keyframes be-scene {
      0%, 50%, 100% { opacity: 0; }
      2%, 48% { opacity: 1; }
    }
    .be-emphasis { animation: be-emphasis 8s ease-in-out infinite; }
    @keyframes be-emphasis {
      0%, 17% { opacity: 1; }
      34%, 97% { opacity: .25; }
      100% { opacity: 1; }
    }
    .be-links path, .be-links use, .be-strong { animation: be-draw 8s ease-in-out infinite; }
    .be-tips { animation: be-tips 8s ease-in-out infinite; }
    @keyframes be-draw {
      0%, 6% { stroke-dasharray: 0 1; stroke-dashoffset: -.5; opacity: 0; }
      10% { opacity: 1; }
      21%, 94% { stroke-dasharray: 1 0; stroke-dashoffset: 0; opacity: 1; }
      100% { opacity: 0; }
    }
    @keyframes be-tips {
      0%, 17%, 100% { opacity: 0; }
      22%, 94% { opacity: 1; }
    }
    .be-pulse { opacity: 0; fill: #ffe192; animation: be-pulse 8s ease-in-out var(--delay) infinite; }
    @keyframes be-pulse {
      0%, 15%, 100% { opacity: 0; }
      7% { opacity: 1; }
    }
    .be-result { animation: be-result 8s ease-in-out infinite; }
    @keyframes be-result {
      0%, 53%, 96%, 100% { opacity: 0; }
      61%, 91% { opacity: 1; }
    }
    [data-motion="reduced"] .be-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.be-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="be-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="be-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="be-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="be-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="be-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="be-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="be-input">
      <use href="#be-tile" transform="translate(178) scale(1.63 .84) rotate(-.6)"/>
      <use href="#be-tile" transform="translate(389) scale(2.15 .84) rotate(.6)"/>
      <use href="#be-tile" transform="translate(600) scale(1.55 .84)"/>
      <use href="#be-tile" transform="translate(808) scale(2.12 .84) rotate(-.6)"/>
      <use href="#be-tile" transform="translate(1026) scale(1.82 .84) rotate(.6)"/>
    </g>
    <path id="be-layer" d="M-468-27 Q-205-30 468-27 Q482-27 482-14 L481 14 Q481 27 468 27 Q20 29-468 27 Q-482 27-482 14 L-482-14 Q-482-27-468-27Z"/>
    <g id="be-layer-box" filter="url(#be-pencil)">
      <use href="#be-layer" y="5" fill="#796043" opacity=".22"/>
      <use href="#be-layer" fill="#bed6b6" stroke="#527656" stroke-width="3"/>
      <use href="#be-layer" fill="url(#be-shade)"/>
    </g>
    <path id="be-chip" d="M-122-28 Q-10-30 122-28 Q135-28 135-15 L134 14 Q134 28 121 28 Q-18 29-122 28 Q-134 28-134 14 L-135-15 Q-135-28-122-28Z"/>
    <path id="be-down" d="M0 0L1 21 M-9 12L1 22 11 11" fill="none" stroke="#527656" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path id="be-pair" pathLength="1" d="M821 103 Q915 31 1015 103"/>
    <path id="be-pair-tips" d="M824 86L821 103 839 103 M997 103L1015 103 1011 85"/>
  </defs>

  <rect width="1200" height="650" fill="url(#be-paper)"/>
  <rect width="1200" height="650" fill="url(#be-grid)"/>
  <g filter="url(#be-pencil)">
    <path fill="#f3b07b" d="M35 41Q125 34 498 36L489 46 502 55Q230 54 32 59L38 51Z"/>
    <use href="#be-input" y="158" fill="#a07041" opacity=".22"/>
    <use href="#be-input" y="152" fill="#fff0d6" stroke="#724728" stroke-width="1.7"/>
    <use href="#be-input" y="152" fill="url(#be-shade)"/>
    <g transform="translate(0 198)">
      <use href="#be-down" x="178"/><use href="#be-down" x="389"/><use href="#be-down" x="600"/>
      <use href="#be-down" x="808"/><use href="#be-down" x="1026"/>
    </g>
    <use href="#be-down" x="600" y="414"/>
    <use href="#be-down" x="600" y="504"/>
    <path d="M35 601Q533 598 1160 601" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
  </g>
  <text class="be-heading" x="40" y="51">Analyzing sentiment</text>

  <!-- Draw each connection from its midpoint out to the two words. -->
  <g fill="none" stroke="#46799b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <g class="be-links">
      <path pathLength="1" d="M178 103 Q275 39 369 103"/>
      <path pathLength="1" d="M441 103 Q514 53 590 103"/>
      <path pathLength="1" d="M612 103 Q707 41 795 103"/>
      <path pathLength="1" d="M395 103 C601 19 896 -8 1075 103"/>
      <use href="#be-pair" stroke-width="5"/>
    </g>
    <g class="be-tips">
      <path d="M182 88L178 103 194 103 M353 103L369 103 365 88 M445 88L441 103 457 103 M574 103L590 103 586 88"/>
      <path d="M616 88L612 103 628 103 M779 103L795 103 791 88 M401 87L395 103 411 104 M1059 104L1075 103 1070 87"/>
      <use href="#be-pair-tips"/>
    </g>
    <g class="be-scene be-negative" stroke="#285b89" stroke-width="8">
      <use class="be-strong" href="#be-pair"/>
      <use class="be-tips" href="#be-pair-tips"/>
    </g>
  </g>
  <g text-anchor="middle">
    <text x="178" y="166">The</text><text x="389" y="166">movie</text>
    <text x="600" y="166">was</text><text x="1026" y="166">good</text>

    <g class="be-stack">
      <g transform="translate(600 254) rotate(-.14)">
        <use href="#be-layer-box"/>
        <use href="#be-layer" class="be-pulse" style="--delay: 1.65s"/>
        <text y="12">Encoder layer</text>
      </g>
      <g transform="translate(600 318) rotate(.12)">
        <use href="#be-layer-box"/>
        <use href="#be-layer" class="be-pulse" style="--delay: 2.3s"/>
        <text y="12">Encoder layer</text>
      </g>
      <g transform="translate(600 382) rotate(-.1)">
        <use href="#be-layer-box"/>
        <use href="#be-layer" class="be-pulse" style="--delay: 2.95s"/>
        <text y="12">Encoder layer</text>
      </g>
      <g transform="translate(600 470)">
        <g filter="url(#be-pencil)">
          <use href="#be-chip" y="5" fill="#796043" opacity=".22"/>
          <use href="#be-chip" fill="#bad7e6" stroke="#426988" stroke-width="3"/>
          <use href="#be-chip" fill="url(#be-shade)"/>
        </g>
        <use href="#be-chip" class="be-pulse" style="--delay: 3.6s"/>
        <text y="12" fill="#264964">Classifier</text>
      </g>
    </g>

    <use href="#be-chip" x="600" y="560" fill="#fff0d6" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 9"/>
    <g class="be-scene be-positive">
      <text x="808" y="166">really</text>
      <g class="be-result" transform="translate(600 560)">
        <use href="#be-chip" fill="#99c896" stroke="#416c40" stroke-width="3" filter="url(#be-pencil)"/>
        <use href="#be-chip" fill="url(#be-shade)"/>
        <text y="13" fill="#214626">Positive</text>
      </g>
    </g>
    <g class="be-scene be-negative">
      <use href="#be-tile" class="be-emphasis" transform="translate(808 152) scale(2.12 .84) rotate(-.6)"
           fill="#ffd373" stroke="#a9651c" stroke-width="2" filter="url(#be-pencil)"/>
      <text x="808" y="166">not</text>
      <g class="be-result" transform="translate(600 560)">
        <use href="#be-chip" fill="#e8a68d" stroke="#a6543d" stroke-width="3" filter="url(#be-pencil)"/>
        <use href="#be-chip" fill="url(#be-shade)"/>
        <text y="13" fill="#682e20">Negative</text>
      </g>
    </g>
  </g>
  <text x="600" y="636" text-anchor="middle" class="be-note">The meaning of a word depends on the words around it.</text>
  <rect width="1200" height="650" filter="url(#be-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};