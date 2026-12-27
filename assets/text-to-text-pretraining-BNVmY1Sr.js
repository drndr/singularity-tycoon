var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="tt-notes"
     role="img" aria-labelledby="tt-title tt-description">
  <title id="tt-title">One text-to-text format for three tasks</title>
  <desc id="tt-description">During pre-training, a single star replaces “really good” in “The movie was really good”. The model generates the missing phrase. After adaptation, the same review with a translation instruction produces “Der Film war wirklich gut”. With a sentiment instruction, the output is the word “positive”.</desc>
  <style>
    .tt-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .tt-notes .tt-heading { font-size: 43px; }
    .tt-notes .tt-note { font: italic 35px Georgia, serif; }
    .tt-notes .tt-instruction { font-size: 38px; fill: #264964; }

    /* Each scene gets seven seconds. The reduced-motion view keeps the completed pretraining example. */
    .tt-pretrain { --phase: 0s; }
    .tt-translate { --phase: -14s; opacity: 0; }
    .tt-sentiment { --phase: -7s; opacity: 0; }
    .tt-scene { animation: tt-scene 21s ease-in-out var(--phase) infinite; }
    .tt-word { animation: tt-word 21s ease-out calc(var(--phase) + var(--step, 0) * .36s) infinite; }
    .tt-instruction { animation: tt-instruction 7s ease-out infinite; }
    .tt-ending { opacity: 0; animation: tt-ending 21s ease-in-out infinite; }
    .tt-highlight { opacity: 0; animation: tt-highlight 21s ease-in-out infinite; }
    .tt-placeholder { animation: tt-placeholder 21s ease-in-out infinite; }
    .tt-caption { opacity: 0; animation: tt-caption 21s ease-in-out infinite; }
    @keyframes tt-caption {
      0%, 33.333%, 100% { opacity: 0; }
      35%, 98% { opacity: 1; }
    }
    .tt-glow { opacity: 0; animation: tt-glow 7s ease-in-out infinite; }
    .tt-flow {
      stroke-dasharray: 1;
      animation: tt-draw 7s ease-out var(--delay, 0s) infinite, tt-fade 7s ease-in-out infinite;
    }
    @keyframes tt-scene {
      0%, 33.333%, 100% { opacity: 0; }
      1.6%, 31.7% { opacity: 1; }
    }
    @keyframes tt-ending {
      0%, 7%, 33.333%, 100% { opacity: 1; }
      9%, 31.7% { opacity: 0; }
    }
    @keyframes tt-highlight {
      0%, 3%, 10%, 100% { opacity: 0; }
      5%, 8% { opacity: 1; }
    }
    @keyframes tt-placeholder {
      0%, 8%, 33.333%, 100% { opacity: 0; }
      10%, 31.7% { opacity: 1; }
    }
    @keyframes tt-instruction {
      0% { transform: translateX(-92px); opacity: 0; }
      12%, 100% { transform: translateX(0); opacity: 1; }
    }
    @keyframes tt-draw {
      0%, 26% { stroke-dashoffset: 1; }
      32%, 100% { stroke-dashoffset: 0; }
    }
    @keyframes tt-fade {
      0%, 25%, 100% { opacity: 0; }
      29%, 95% { opacity: 1; }
    }
    @keyframes tt-glow {
      0%, 30%, 43%, 100% { opacity: 0; }
      36% { opacity: 1; }
    }
    @keyframes tt-word {
      0%, 13.5%, 50%, 100% { opacity: 0; transform: translateY(-17px); }
      15%, 35% { opacity: 1; transform: translateY(0); }
    }
    [data-motion="reduced"] .tt-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.tt-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="tt-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="tt-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="tt-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="tt-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="tt-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="tt-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="tt-paper-tile" filter="url(#tt-pencil)">
      <use href="#tt-tile" y="6" fill="#a07041" opacity=".22" stroke="none"/>
      <use href="#tt-tile" stroke-width="1.7"/>
      <use href="#tt-tile" fill="url(#tt-shade)" stroke="none"/>
    </g>
    <g id="tt-phrase">
      <use href="#tt-paper-tile" transform="translate(808) scale(2.12 .91) rotate(-.6)"/>
      <use href="#tt-paper-tile" transform="translate(1026) scale(1.82 .91) rotate(.6)"/>
    </g>
    <path id="tt-star" d="M0-24Q5-5 24 0Q5 5 0 24Q-6 5-24 0Q-5-5 0-24Z" fill="#945817" stroke="#945817" stroke-linejoin="round" stroke-width="3"/>
    <path id="tt-task" d="M-226-35 Q-18-38 227-35 Q243-35 243-19 L242 19 Q242 35 226 35 Q-12 38-226 35 Q-242 35-242 18 L-243-20 Q-243-35-226-35Z"/>
    <g id="tt-blue" filter="url(#tt-pencil)">
      <use href="#tt-task" y="5" fill="#796043" opacity=".22"/>
      <use href="#tt-task" fill="#bad7e6" stroke="#426988" stroke-width="3"/>
      <use href="#tt-task" fill="url(#tt-shade)"/>
    </g>
    <path id="tt-block" d="M-168-47Q-9-50 169-47Q189-47 189-27L188 28Q188 47 168 47Q24 50-169 47Q-189 47-189 27L-188-29Q-188-47-168-47Z"/>
    <path id="tt-arrow" pathLength="1" d="M0 0Q-2 17 1 36L-12 23M1 36L14 22" fill="none" stroke="#745687" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  </defs>

  <rect width="1200" height="650" fill="url(#tt-paper)"/>
  <rect width="1200" height="650" fill="url(#tt-grid)"/>
  <g filter="url(#tt-pencil)">
    <path fill="#f3b07b" d="M35 46Q125 39 177 42L169 53 182 61Q97 60 32 66L38 59Z"/>
    <path fill="#f3b07b" d="M35 437Q143 432 210 434L202 445 216 453Q98 452 32 457L38 450Z"/>
    <path d="M35 583Q530 579 1160 584" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
  </g>
  <text class="tt-heading" x="40" y="58">Input</text>
  <text class="tt-heading" x="40" y="450">Output</text>

  <!-- The movie review stays in place. Only the missing phrase and the task instruction change. -->
  <g transform="translate(0 200)" text-anchor="middle">
    <g fill="#fff0d6" stroke="#724728">
      <use href="#tt-paper-tile" transform="translate(178) scale(1.63 .91) rotate(-.6)"/>
      <use href="#tt-paper-tile" transform="translate(389) scale(2.15 .91) rotate(.6)"/>
      <use href="#tt-paper-tile" transform="translate(600) scale(1.55 .91)"/>
    </g>
    <text x="178" y="14">The</text><text x="389" y="14">movie</text><text x="600" y="14">was</text>
    <g class="tt-ending">
      <use href="#tt-phrase" fill="#fff0d6" stroke="#724728"/>
      <use href="#tt-phrase" class="tt-highlight" fill="#ffd373" stroke="#a9651c"/>
      <text x="808" y="14">really</text><text x="1026" y="14">good</text>
    </g>
    <g class="tt-placeholder">
      <use href="#tt-task" transform="translate(910) scale(.85 1.16)" stroke-width="3" stroke="#a9651c" stroke-dasharray="10 8" fill="#ffebba" filter="url(#tt-pencil)"/>
      <use href="#tt-star" x="910"/>
    </g>
  </g>

  <g transform="translate(600 350)">
    <use href="#tt-arrow" y="-97" class="tt-flow"/>
    <g filter="url(#tt-pencil)">
      <use href="#tt-block" y="6" fill="#796043" opacity=".22"/>
      <use href="#tt-block" fill="#d9c8e6" stroke="#745687" stroke-width="3.5"/>
      <use href="#tt-block" fill="url(#tt-shade)"/>
    </g>
    <use href="#tt-block" class="tt-glow" fill="#f5e1fc"/>
    <text text-anchor="middle" y="15" class="tt-heading" fill="#543968">Model</text>
    <use href="#tt-arrow" y="62" class="tt-flow" style="--delay: .6s"/>
  </g>

  <g class="tt-scene tt-pretrain">
    <text class="tt-note" x="1160" y="55" text-anchor="end">Pre-training</text>
    <use href="#tt-star" transform="translate(478 104) scale(.78)"/>
    <text class="tt-note" x="516" y="115">Placeholder</text>
    <g text-anchor="middle" transform="translate(0 510)">
      <g class="tt-word">
        <use href="#tt-paper-tile" transform="translate(379) scale(1.04 .91)" fill="#ffebba" stroke="#a9651c"/>
        <use href="#tt-star" x="379"/>
      </g>
      <g class="tt-word" style="--step: 1">
        <use href="#tt-paper-tile" transform="translate(560) scale(2.12 .91) rotate(-.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="560" y="14">really</text>
      </g>
      <g class="tt-word" style="--step: 2">
        <use href="#tt-paper-tile" transform="translate(778) scale(1.82 .91) rotate(.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="778" y="14">good</text>
      </g>
    </g>
    <text x="600" y="628" class="tt-note" text-anchor="middle">The model learns to generate missing sequences of words.</text>
  </g>
  <g class="tt-scene tt-translate">
    <text class="tt-note" x="1160" y="55" text-anchor="end">Translation</text>
    <g transform="translate(600 99)" text-anchor="middle">
      <g class="tt-instruction"><use href="#tt-blue"/><text y="13">Translate to German</text></g>
    </g>
    <g text-anchor="middle" transform="translate(0 510)">
      <g class="tt-word" style="--step: 0">
        <use href="#tt-paper-tile" transform="translate(178) scale(1.63 .91) rotate(-0.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="178" y="14">Der</text>
      </g>
      <g class="tt-word" style="--step: 1">
        <use href="#tt-paper-tile" transform="translate(378) scale(1.96 .91) rotate(0.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="378" y="14">Film</text>
      </g>
      <g class="tt-word" style="--step: 2">
        <use href="#tt-paper-tile" transform="translate(574) scale(1.55 .91) rotate(-0.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="574" y="14">war</text>
      </g>
      <g class="tt-word" style="--step: 3">
        <use href="#tt-paper-tile" transform="translate(798) scale(2.52 .91) rotate(0.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="798" y="14">wirklich</text>
      </g>
      <g class="tt-word" style="--step: 4">
        <use href="#tt-paper-tile" transform="translate(1026) scale(1.61 .91) rotate(-0.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="1026" y="14">gut</text>
      </g>
    </g>
  </g>
  <g class="tt-scene tt-sentiment">
    <text class="tt-note" x="1160" y="55" text-anchor="end">Sentiment analysis</text>
    <g transform="translate(600 99)" text-anchor="middle">
      <g class="tt-instruction"><use href="#tt-blue"/><text y="13">Analyze sentiment</text></g>
    </g>
    <g text-anchor="middle" transform="translate(600 510)">
      <g class="tt-word">
        <use href="#tt-paper-tile" transform="scale(2.54 .91) rotate(-.4)" fill="#ffd373" stroke="#a9651c"/>
        <text y="14">positive</text>
      </g>
    </g>
  </g>
  <text class="tt-note tt-caption" x="600" y="628" text-anchor="middle">Different tasks, the same text-in, text-out format.</text>
  <rect width="1200" height="650" filter="url(#tt-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};