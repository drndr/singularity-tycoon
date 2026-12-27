var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="g2-notes"
     role="img" aria-labelledby="g2-title g2-description">
  <title id="g2-title">One GPT-2 decoder, three tasks</title>
  <desc id="g2-description">Illustrative completions from the same model. It continues “The sun disappeared behind” with “the mountains.” A question about the capital of France prompts “Paris.” A snow report followed by “TL;DR:” prompts the summary “Snow closed the schools.” No extra training occurs between examples.</desc>
  <style>
    .g2-notes { display: block; width: 100%; fill: #492e1d; font: bold 43px 'Fraunces', Georgia, serif; text-anchor: middle; }
    .g2-notes .g2-note { font: italic 35px Georgia, serif; }
    .g2-notes .g2-cue { fill: #613f79; }
    .g2-notes .g2-model { font-size: 51px; fill: #264964; }

    /* Each prompt has seven seconds. Only the examples change. */
    .g2-story { --offset: 0s; opacity: 0; }
    .g2-question { --offset: -14s; opacity: 0; }
    .g2-summary { --offset: -7s; }
    .g2-example { animation: g2-example 21s ease-in-out var(--offset) infinite; }
    @keyframes g2-example {
      0%, 33.333%, 100% { opacity: 0; }
      2%, 31.333% { opacity: 1; }
    }
    /* The final prompt gets extra reading time before the first word. */
    .g2-word { animation: g2-word 21s ease-out calc(var(--offset) + var(--wait)) infinite backwards; }
    @keyframes g2-word {
      0%, 11% { opacity: 0; transform: translateY(-13px); }
      13%, 40% { opacity: 1; transform: translateY(0); }
      42%, 100% { opacity: 0; transform: translateY(0); }
    }
    [data-motion="reduced"] .g2-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.g2-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="g2-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="g2-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="g2-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="g2-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="g2-pencil" x="-4%" y="-10%" width="108%" height="124%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="g2-prompt" d="M96 84Q565 80 1106 84Q1126 85 1125 105L1124 202Q1125 222 1103 222Q605 225 96 222Q75 222 75 202L74 104Q75 84 96 84Z"/>
    <path id="g2-highlight" d="M-50-19Q-2-22 49-20L46-2 50 19Q4 16-49 21L-46 5Z" fill="#e1c8f2"/>
    <path id="g2-tile" vector-effect="non-scaling-stroke"
          d="M-40-42Q-4-44 39-42Q50-42 50-28L49 29Q49 42 39 42Q-5 44-39 42Q-50 42-50 28L-50-29Q-50-42-40-42Z"/>
    <g id="g2-gold" filter="url(#g2-pencil)">
      <use href="#g2-tile" y="6" fill="#a07041" opacity=".22"/>
      <use href="#g2-tile" fill="#ffd373" stroke="#a9651c" stroke-width="1.8"/>
      <use href="#g2-tile" fill="url(#g2-shade)"/>
    </g>
    <path id="g2-box" d="M-190-37Q-24-40 190-37Q205-37 205-22L204 22Q204 37 189 37Q18 40-190 37Q-205 37-205 22L-205-22Q-205-36-190-37Z"/>
    <g id="g2-layer">
      <use href="#g2-box" y="5" fill="#796043" opacity=".23"/>
      <use href="#g2-box" fill="#bad7e6" stroke="#426988" stroke-width="3.5"/>
      <use href="#g2-box" fill="url(#g2-shade)"/>
    </g>
    <path id="g2-down" d="M0 0L1 34M-12 22L1 35 14 22" fill="none" stroke="#426988" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </defs>

  <rect width="1200" height="650" fill="url(#g2-paper)"/>
  <rect width="1200" height="650" fill="url(#g2-grid)"/>
  <g filter="url(#g2-pencil)">
    <path d="M343 43Q556 37 856 42L850 51 859 61Q572 58 342 64L349 52Z" fill="#f3b07b"/>
    <use href="#g2-prompt" y="6" fill="#a07041" opacity=".22"/>
    <use href="#g2-prompt" fill="#fff3d9" stroke="#875832" stroke-width="3"/>
    <use href="#g2-down" x="600" y="236"/>
    <use href="#g2-layer" transform="translate(600 323) rotate(-.6)"/>
    <use href="#g2-layer" transform="translate(600 349) rotate(.5)"/>
    <use href="#g2-layer" transform="translate(600 375) rotate(-.25)"/>
    <use href="#g2-down" x="600" y="427"/>
  </g>
  <text class="g2-model" x="600" y="393">GPT-2</text>

  <g class="g2-example g2-story">
    <text x="600" y="55">Text generation</text>
    <text x="600" y="168">The sun disappeared behind</text>
    <g transform="translate(0 523)">
      <g class="g2-word" style="--wait: 0s">
        <use href="#g2-gold" transform="translate(442) scale(1.42 1) rotate(-.6)"/>
        <text x="442" y="14">the</text>
      </g>
      <g class="g2-word" style="--wait: .8s">
        <use href="#g2-gold" transform="translate(679) scale(3 1) rotate(.4)"/>
        <text x="679" y="14">mountains.</text>
      </g>
    </g>
  </g>

  <g class="g2-example g2-question">
    <text x="600" y="55">Question answering</text>
    <use href="#g2-highlight" transform="translate(217 128) scale(.8 1.18)"/>
    <use href="#g2-highlight" transform="translate(600 184) scale(.8 1.18)"/>
    <text class="g2-cue" x="217" y="141">Q:</text>
    <text x="638" y="141">What is the capital of France?</text>
    <text class="g2-cue" x="600" y="198">A:</text>
    <g transform="translate(600 523)">
      <g class="g2-word" style="--wait: .4s">
        <use href="#g2-gold" transform="scale(1.96 1) rotate(-.4)"/>
        <text y="14">Paris.</text>
      </g>
    </g>
  </g>

  <g class="g2-example g2-summary">
    <text x="600" y="55">Summarization</text>
    <text x="600" y="141">Heavy snow fell overnight.</text>
    <text x="499" y="198">All schools in town were closed.</text>
    <use href="#g2-highlight" transform="translate(971 184) scale(1.84 1.18)"/>
    <text class="g2-cue" x="971" y="198">TL;DR:</text>
    <g transform="translate(0 523)">
      <g class="g2-word" style="--wait: .7s">
        <use href="#g2-gold" transform="translate(290) scale(1.86 1) rotate(-.6)"/>
        <text x="290" y="14">Snow</text>
      </g>
      <g class="g2-word" style="--wait: 1.3s">
        <use href="#g2-gold" transform="translate(499) scale(2 1) rotate(.5)"/>
        <text x="499" y="14">closed</text>
      </g>
      <g class="g2-word" style="--wait: 1.9s">
        <use href="#g2-gold" transform="translate(686) scale(1.42 1) rotate(-.4)"/>
        <text x="686" y="14">the</text>
      </g>
      <g class="g2-word" style="--wait: 2.5s">
        <use href="#g2-gold" transform="translate(889) scale(2.32 1) rotate(.55)"/>
        <text x="889" y="14">schools.</text>
      </g>
    </g>
  </g>
  <path d="M35 588Q530 584 1160 589" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
  <text class="g2-note" x="600" y="630">One model, many tasks. No additional training.</text>
  <rect width="1200" height="650" filter="url(#g2-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};