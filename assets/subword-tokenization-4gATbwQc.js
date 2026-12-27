var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="sw-notes"
     role="img" aria-labelledby="sw-title sw-description">
  <title id="sw-title">New word, familiar pieces</title>
  <desc id="sw-description">One possible tokenization splits “replay” into “re” and “play”, and “playing” into “play” and “ing”. Arrows show how the same three tokens can represent “replaying”.</desc>
  <style>
    .sw-notes { display: block; width: 100%; fill: #492e1d; font: bold 62px 'Fraunces', Georgia, serif; text-anchor: middle; }
    .sw-notes .sw-heading { font-size: 46px; }
    .sw-notes .sw-caption { font: italic 46px Georgia, serif; }
    .sw-re { color: #b7d8ee; fill: #264964; }
    .sw-play { color: #ffd475; fill: #704012; }
    .sw-ing { color: #c3dfab; fill: #315736; }
    .sw-whole { color: #fff3d9; opacity: 0; }
    .sw-notes .sw-letters { transform: translateX(0); }

    /* The letters stay on the page as the paper behind them separates. */
    .sw-examples { animation: sw-lift 14s ease-in-out infinite; }
    .sw-examples .sw-whole { animation: sw-whole 14s ease-in-out infinite; }
    .sw-examples .sw-letters { animation: sw-split 14s ease-in-out infinite; }
    .sw-examples .sw-piece { animation: sw-color 14s ease-in-out infinite; }
    .sw-rays { opacity: 0; animation: sw-rays 14s ease-in-out infinite; }
    @keyframes sw-lift {
      0%, 28%, 100% { transform: translateY(139px); }
      39%, 90% { transform: translateY(0); }
    }
    @keyframes sw-whole {
      0%, 12%, 99%, 100% { opacity: 1; }
      16%, 95% { opacity: 0; }
    }
    @keyframes sw-split {
      0%, 12%, 99%, 100% { transform: translateX(var(--join)); fill: #492e1d; }
      20%, 92% { transform: translateX(0); fill: inherit; }
    }
    @keyframes sw-color {
      0%, 14%, 96%, 100% { opacity: 0; }
      20%, 92% { opacity: 1; }
    }
    @keyframes sw-rays {
      0%, 20%, 33%, 100% { opacity: 0; }
      23%, 30% { opacity: 1; }
    }

    /* Read the new word first, then trace its pieces back to the examples. */
    .sw-result { animation: sw-result 14s ease-in-out infinite; }
    .sw-result .sw-whole { animation: sw-new 14s ease-in-out infinite; }
    .sw-result .sw-letters { animation: sw-open 14s ease-in-out infinite; }
    .sw-result .sw-piece { animation: sw-match 14s var(--timing) infinite; }
    .sw-arrow { stroke-dasharray: 1; animation: sw-draw 14s var(--trace) infinite; }
    .sw-caption { animation: sw-caption 14s ease-in-out infinite; }
    .sw-re { --start: 49%; }
    .sw-play { --start: 54%; }
    .sw-ing { --start: 59%; }
    .sw-result .sw-re, .sw-result .sw-play, .sw-result .sw-ing {
      --trace: linear(0 0% var(--start), 1 calc(var(--start) + 7%) 100%);
      --timing: linear(0 0% calc(var(--start) + 6%), 1 calc(var(--start) + 10%) 100%);
    }
    @keyframes sw-result {
      0%, 36%, 94%, 100% { opacity: 0; }
      41%, 89% { opacity: 1; }
    }
    @keyframes sw-new {
      0%, 49%, 100% { opacity: 1; }
      53%, 94% { opacity: 0; }
    }
    @keyframes sw-open {
      0%, 49%, 100% { transform: translateX(var(--join)); fill: #492e1d; }
      56%, 94% { transform: translateX(0); fill: inherit; }
    }
    @keyframes sw-match { from { opacity: 0; } to { opacity: 1; } }
    @keyframes sw-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
    @keyframes sw-caption {
      0%, 68%, 100% { opacity: 0; }
      73%, 94% { opacity: 1; }
    }
    [data-motion="reduced"] .sw-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.sw-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="sw-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="sw-hatch" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".36"/>
    </pattern>
    <radialGradient id="sw-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="sw-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="sw-pencil" x="-8%" y="-15%" width="116%" height="130%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="sw-face" d="M-83-54Q6-57 83-54Q100-54 100-36L99 37Q100 54 83 54Q3 56-84 54Q-99 54-100 36L-99-37Q-99-54-83-54Z"/>
    <g id="sw-tile" filter="url(#sw-pencil)">
      <use href="#sw-face" y="12" fill="#9e653c" opacity=".21"/>
      <use href="#sw-face" y="7" fill="#d2a56d" stroke="#79502e" stroke-width="3"/>
      <use href="#sw-face" fill="currentColor" stroke="#704427" stroke-width="3"/>
      <use href="#sw-face" fill="url(#sw-hatch)"/>
      <path d="M-90-22Q-91-43-79-44Q-16-47 70-45" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round" opacity=".76"/>
    </g>
    <g id="sw-glint" fill="none" stroke="#bf761e" stroke-width="7" stroke-linecap="round">
      <path d="M-35-15L-47-33M0-21L2-49M35-14L51-32"/>
    </g>
  </defs>
  <rect width="1200" height="650" fill="url(#sw-paper)"/>
  <rect width="1200" height="650" fill="url(#sw-grid)"/>
  <g class="sw-examples">
    <path fill="#f3b07b" filter="url(#sw-pencil)" d="M413 58Q603 48 790 53L779 64 791 73Q581 69 407 78L419 67Z"/>
    <text class="sw-heading" x="600" y="68">Familiar words</text>
    <g transform="translate(0 176)">
      <g class="sw-whole">
        <use href="#sw-tile" transform="translate(300) scale(1.58 1)"/>
        <use href="#sw-tile" transform="translate(900) scale(1.72 1)"/>
      </g>
      <g class="sw-re" transform="translate(174)" style="--join:65px">
        <use class="sw-piece" href="#sw-tile" transform="scale(.79 1) rotate(-1)"/>
        <text class="sw-letters" y="19" textLength="62" lengthAdjust="spacingAndGlyphs">re</text>
      </g>
      <g class="sw-play" transform="translate(388)" style="--join:-57px">
        <use class="sw-piece" href="#sw-tile" transform="scale(1.15 1)"/>
        <text class="sw-letters" y="19" textLength="122" lengthAdjust="spacingAndGlyphs">play</text>
        <use class="sw-rays" href="#sw-glint" transform="translate(-65 -64) rotate(-20)"/>
      </g>
      <g class="sw-play" transform="translate(790)" style="--join:66px">
        <use class="sw-piece" href="#sw-tile" transform="scale(1.15 1) rotate(.6)"/>
        <text class="sw-letters" y="19" textLength="122" lengthAdjust="spacingAndGlyphs">play</text>
        <use class="sw-rays" href="#sw-glint" transform="translate(76 -64) rotate(20)"/>
      </g>
      <g class="sw-ing" transform="translate(1022)" style="--join:-61px">
        <use class="sw-piece" href="#sw-tile" transform="scale(.91 1) rotate(-1)"/>
        <text class="sw-letters" y="19" textLength="88" lengthAdjust="spacingAndGlyphs">ing</text>
      </g>
    </g>
  </g>
  <g class="sw-result">
    <g stroke-width="7" stroke-linejoin="round" stroke-linecap="round" filter="url(#sw-pencil)">
      <g class="sw-re" stroke="#416e91">
        <path class="sw-arrow" fill="none" pathLength="1" d="M174 262Q186 330 351 373L324 377 351 373 335 348"/>
      </g>
      <g class="sw-play" stroke="#b57321">
        <path class="sw-arrow" fill="none" pathLength="1" d="M388 262C410 312 537 288 585 369L562 358"/>
        <path class="sw-arrow" fill="none" pathLength="1" d="M790 262C757 310 631 289 585 369L610 358"/>
      </g>
      <g class="sw-ing" stroke="#517b46">
        <path class="sw-arrow" fill="none" pathLength="1" d="M1022 262Q1001 336 832 373L850 348 832 373 861 377"/>
      </g>
    </g>
    <g transform="translate(0 450)">
      <use class="sw-whole" href="#sw-tile" transform="translate(600) scale(2.04 1)"/>
      <g class="sw-re" transform="translate(371)" style="--join:124px">
        <use class="sw-piece" href="#sw-tile" transform="scale(.79 1) rotate(-.8)"/>
        <text class="sw-letters" y="19" textLength="62" lengthAdjust="spacingAndGlyphs">re</text>
      </g>
      <g class="sw-play" transform="translate(585)" style="--join:2px">
        <use class="sw-piece" href="#sw-tile" transform="scale(1.15 1)"/>
        <text class="sw-letters" y="19" textLength="122" lengthAdjust="spacingAndGlyphs">play</text>
      </g>
      <g class="sw-ing" transform="translate(811)" style="--join:-119px">
        <use class="sw-piece" href="#sw-tile" transform="scale(.91 1) rotate(.8)"/>
        <text class="sw-letters" y="19" textLength="88" lengthAdjust="spacingAndGlyphs">ing</text>
      </g>
    </g>
    <g class="sw-caption">
      <text x="600" y="599">New word, familiar pieces.</text>
      <path fill="none" stroke="#be782c" stroke-width="5" stroke-linecap="round" filter="url(#sw-pencil)" d="M568 614Q718 606 855 611L804 616"/>
    </g>
  </g>
  <rect width="1200" height="650" filter="url(#sw-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};