var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="kd-notes"
     role="img" aria-labelledby="kd-title kd-description">
  <title id="kd-title">Learning from a teacher through knowledge distillation</title>
  <desc id="kd-description">A large teacher and a smaller student both predict “money” in “I took my ___ to the bank”. The teacher gives money, card, bag and other words probabilities of 80%, 10%, 5% and 5%. The student starts at 45%, 10%, 35% and 10%. After training to imitate the teacher, the student gives 76%, 12%, 6% and 6% while staying small. These probabilities are illustrative.</desc>
  <style>
    .kd-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .kd-notes .kd-heading { font-size: 43px; }
    .kd-notes .kd-note { font: italic 35px Georgia, serif; }
    .kd-notes .kd-chart { font-size: 36px; font-variant-numeric: tabular-nums; }

    /* Both networks predict once. Only the student changes in the two training steps. */
    .kd-notes .kd-animated { animation-duration: 18s; animation-timing-function: ease-in-out; animation-iteration-count: infinite; }
    .kd-flash { opacity: 0; animation-name: kd-flash; animation-delay: var(--delay); }
    .kd-learning { opacity: 0; animation-name: kd-learning; animation-delay: var(--delay); }
    .kd-arrow { stroke-dasharray: 1; animation-name: kd-arrow; }
    .kd-head { animation-name: kd-head; }
    .kd-prob { transform: scaleX(var(--after)); animation-name: kd-prob; }
    .kd-teacher { animation-name: kd-teacher; }
    .kd-first { opacity: 0; animation-name: kd-first; }
    .kd-middle { opacity: 0; animation-name: kd-middle; }
    .kd-last { animation-name: kd-last; }
    .kd-training { opacity: 0; animation-name: kd-training; }
    @keyframes kd-flash {
      0%, 5%, 100% { opacity: 0; }
      2.5% { opacity: 1; }
    }
    @keyframes kd-learning {
      0%, 37%, 45%, 56%, 64%, 100% { opacity: 0; }
      41%, 60% { opacity: 1; }
    }
    @keyframes kd-arrow {
      0%, 29% { stroke-dashoffset: 1; opacity: 0; }
      30% { opacity: 1; }
      38%, 95% { stroke-dashoffset: 0; opacity: 1; }
      100% { stroke-dashoffset: 0; opacity: 0; }
    }
    @keyframes kd-head {
      0%, 36%, 100% { opacity: 0; }
      39%, 95% { opacity: 1; }
    }
    @keyframes kd-prob {
      0%, 10%, 100% { transform: scaleX(0); }
      18%, 41% { transform: scaleX(var(--before)); }
      51%, 60% { transform: scaleX(var(--mid)); }
      71%, 96% { transform: scaleX(var(--after)); }
    }
    @keyframes kd-teacher {
      0%, 15%, 100% { opacity: 0; }
      18%, 96% { opacity: 1; }
    }
    @keyframes kd-first {
      0%, 15%, 42%, 100% { opacity: 0; }
      18%, 39% { opacity: 1; }
    }
    @keyframes kd-middle {
      0%, 49%, 61%, 100% { opacity: 0; }
      52%, 58% { opacity: 1; }
    }
    @keyframes kd-last {
      0%, 69%, 100% { opacity: 0; }
      72%, 96% { opacity: 1; }
    }
    @keyframes kd-training {
      0%, 42%, 69%, 100% { opacity: 0; }
      45%, 66% { opacity: 1; }
    }
    [data-motion="reduced"] .kd-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.kd-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="kd-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="kd-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="kd-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="kd-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="kd-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="kd-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="kd-tiles">
      <use href="#kd-tile" transform="translate(83) scale(.96 1)"/>
      <use href="#kd-tile" transform="translate(227) scale(1.6 1) rotate(-1)"/>
      <use href="#kd-tile" transform="translate(386) scale(1.25 1) rotate(1)"/>
      <use href="#kd-tile" transform="translate(575) scale(2.2 1)"/>
      <use href="#kd-tile" transform="translate(761) scale(1.18 1) rotate(-1)"/>
      <use href="#kd-tile" transform="translate(898) scale(1.25 1)"/>
      <use href="#kd-tile" transform="translate(1065) scale(1.84 1) rotate(.6)"/>
    </g>
    <g id="kd-target" stroke="#a9651c" stroke-width="2">
      <use href="#kd-tile" fill="#ffd373"/><use href="#kd-tile" fill="url(#kd-shade)"/>
    </g>
    <g id="kd-bar">
      <path id="kd-stroke" d="M2-16 Q33-18 83-16 Q103-19 99 4 Q100 18 92 16 Q50 19 1 16Z"/>
      <use href="#kd-stroke" fill="url(#kd-shade)"/>
    </g>
    <path id="kd-layer" d="M-163-12 Q-24-15 162-12 Q174-12 174-3 L173 4 Q173 13 162 12 Q18 14-163 12 Q-174 12-174 4 L-174-4 Q-174-12-163-12Z"/>
    <g id="kd-block">
      <use href="#kd-layer" y="4" fill="#796043" stroke="none" opacity=".22"/>
      <use href="#kd-layer" stroke-width="2.6"/>
      <use href="#kd-layer" fill="url(#kd-shade)" stroke="none"/>
    </g>
    <g id="kd-labels" text-anchor="end">
      <text x="156" y="402">money</text>
      <text x="156" y="454">card</text>
      <text x="156" y="506">bag</text>
      <text x="156" y="558">other</text>
    </g>
    <path id="kd-curve" pathLength="1" d="M578 395 C608 310 646 261 745 282"/>
  </defs>

  <rect width="1200" height="650" fill="url(#kd-paper)"/>
  <rect width="1200" height="650" fill="url(#kd-grid)"/>
  <g filter="url(#kd-pencil)">
    <path fill="#f3b07b" d="M35 42Q125 35 576 37L568 48 580 56Q229 55 32 61L38 53Z"/>
    <use href="#kd-tiles" transform="translate(0 121) scale(1 .82)" fill="#a07041" opacity=".22"/>
    <use href="#kd-tiles" transform="translate(0 115) scale(1 .82)" fill="#fff0d6" stroke="#724728" stroke-width="1.7"/>
    <use href="#kd-tiles" transform="translate(0 115) scale(1 .82)" fill="url(#kd-shade)"/>
    <use href="#kd-target" transform="translate(575 115) scale(2.2 .82)"/>
    <path fill="#a8c9dc" d="M189 194Q271 187 390 190L383 201 395 209Q302 208 186 213L192 204Z"/>
    <path fill="#bed6b6" d="M805 193Q892 188 1015 190L1008 200 1019 209Q906 207 802 213L811 203Z"/>
    <g fill="#bad7e6" stroke="#426988" transform="translate(290 0)">
      <use href="#kd-block" transform="translate(0 238) rotate(-.5)"/>
      <use href="#kd-block" transform="translate(0 268) rotate(.3)"/>
      <use href="#kd-block" transform="translate(0 298) rotate(-.3)"/>
      <use href="#kd-block" transform="translate(0 328) rotate(.4)"/>
    </g>
    <g fill="#bed6b6" stroke="#527656" transform="translate(910 0) scale(.74 1)">
      <use href="#kd-block" transform="translate(0 268) rotate(.5)"/>
      <use href="#kd-block" transform="translate(0 298) rotate(-.5)"/>
    </g>
    <path d="M35 358L544 357 M658 358L1164 356 M35 583Q530 579 1160 584" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
    <path d="M176 367V566 M786 367V566" fill="none" stroke="#936444" stroke-width="3"/>
  </g>
  <text class="kd-heading" x="40" y="53">Learning from a teacher</text>
  <text class="kd-note" x="1160" y="52" text-anchor="end">Example probabilities</text>
  <g text-anchor="middle">
    <text x="83" y="129">I</text><text x="227" y="129">took</text><text x="386" y="129">my</text>
    <text x="575" y="129">?</text><text x="761" y="129">to</text><text x="898" y="129">the</text><text x="1065" y="129">bank</text>
    <text x="290" y="205" fill="#264964">Teacher</text><text x="910" y="205" fill="#294c3a">Student</text>
  </g>
  <g fill="#ffdf91">
    <g transform="translate(290 0)">
      <use href="#kd-layer" y="238" class="kd-animated kd-flash" style="--delay: .1s"/>
      <use href="#kd-layer" y="268" class="kd-animated kd-flash" style="--delay: .43s"/>
      <use href="#kd-layer" y="298" class="kd-animated kd-flash" style="--delay: .76s"/>
      <use href="#kd-layer" y="328" class="kd-animated kd-flash" style="--delay: 1.09s"/>
    </g>
    <g transform="translate(910 0) scale(.74 1)">
      <use href="#kd-layer" y="268" class="kd-animated kd-flash" style="--delay: .43s"/>
      <use href="#kd-layer" y="298" class="kd-animated kd-flash" style="--delay: .94s"/>
      <use href="#kd-layer" y="268" class="kd-animated kd-learning" style="--delay: 0s"/>
      <use href="#kd-layer" y="298" class="kd-animated kd-learning" style="--delay: .55s"/>
    </g>
  </g>
  <g fill="none" stroke="#b8771f" stroke-linecap="round" stroke-linejoin="round" stroke-width="8">
    <use href="#kd-curve" class="kd-animated kd-arrow"/>
    <path class="kd-animated kd-head" d="M722 259L745 282 714 295"/>
  </g>

  <!-- Both charts share a zero point within their column and a scale of 3.6 units per percent. -->
  <g class="kd-chart">
    <use href="#kd-labels"/>
    <g transform="translate(179 0) scale(.036 1)" fill="#5487b3">
      <use href="#kd-bar" y="389" class="kd-animated kd-prob" style="--before:80; --mid:80; --after:80"/>
      <use href="#kd-bar" y="441" class="kd-animated kd-prob" style="--before:10; --mid:10; --after:10"/>
      <use href="#kd-bar" y="493" class="kd-animated kd-prob" style="--before:5; --mid:5; --after:5"/>
      <use href="#kd-bar" y="545" class="kd-animated kd-prob" style="--before:5; --mid:5; --after:5"/>
    </g>
    <g text-anchor="end" class="kd-animated kd-teacher">
      <text x="562" y="402">80%</text><text x="562" y="454">10%</text>
      <text x="562" y="506">5%</text><text x="562" y="558">5%</text>
    </g>
    <g transform="translate(610 0)">
      <use href="#kd-labels"/>
      <g transform="translate(179 0) scale(.036 1)" fill="#629064">
        <use href="#kd-bar" y="389" class="kd-animated kd-prob" style="--before:45; --mid:62; --after:76"/>
        <use href="#kd-bar" y="441" class="kd-animated kd-prob" style="--before:10; --mid:11; --after:12"/>
        <use href="#kd-bar" y="493" class="kd-animated kd-prob" style="--before:35; --mid:19; --after:6"/>
        <use href="#kd-bar" y="545" class="kd-animated kd-prob" style="--before:10; --mid:8; --after:6"/>
      </g>
      <g text-anchor="end" class="kd-animated kd-first">
        <text x="562" y="402">45%</text><text x="562" y="454">10%</text>
        <text x="562" y="506">35%</text><text x="562" y="558">10%</text>
      </g>
      <g text-anchor="end" class="kd-animated kd-middle">
        <text x="562" y="402">62%</text><text x="562" y="454">11%</text>
        <text x="562" y="506">19%</text><text x="562" y="558">8%</text>
      </g>
      <g text-anchor="end" class="kd-animated kd-last">
        <text x="562" y="402">76%</text><text x="562" y="454">12%</text>
        <text x="562" y="506">6%</text><text x="562" y="558">6%</text>
      </g>
    </g>
  </g>
  <g text-anchor="middle" class="kd-note">
    <text x="600" y="626" class="kd-animated kd-first">Both models predict “money”.</text>
    <text x="600" y="626" class="kd-animated kd-training">The student learns from all the probabilities.</text>
    <text x="600" y="626" class="kd-animated kd-last">Similar predictions, fewer parameters.</text>
  </g>
  <rect width="1200" height="650" filter="url(#kd-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};