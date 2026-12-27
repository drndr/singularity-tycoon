var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="ft-notes"
     role="img" aria-labelledby="ft-title ft-description">
  <title id="ft-title">One pre-trained model, three specializations</title>
  <desc id="ft-description">Three copies of the same pre-trained model are fine-tuned separately. Medical texts train the medical model, legal documents train the legal model, and financial reports train the finance model. The original model stays unchanged.</desc>
  <style>
    .ft-notes { display: block; width: 100%; fill: #492e1d; font: bold 39px 'Fraunces', Georgia, serif; text-anchor: middle; }
    .ft-notes .ft-note { font: italic 35px Georgia, serif; }
    .ft-notes .ft-source { font-size: 44px; fill: #264964; }
    .ft-notes .ft-data { font-size: 36px; }

    /* Copies move from behind the original to their own columns before the
       documents appear. The original remains stationary throughout. */
    .ft-branches { animation: ft-branches 18s ease-in-out infinite; }
    .ft-copy { animation: ft-copy 18s ease-in-out infinite; }
    .ft-data { animation: ft-data 18s ease-in-out infinite; }
    @keyframes ft-branches {
      0%, 4%, 98%, 100% { opacity: 0; }
      12%, 94% { opacity: 1; }
    }
    @keyframes ft-copy {
      0%, 5% { transform: translate(var(--from), -430px); opacity: 0; }
      10% { opacity: 1; }
      20%, 94% { transform: translate(0, 0); opacity: 1; }
      98%, 100% { transform: translate(0, 0); opacity: 0; }
    }
    @keyframes ft-data {
      0%, 20%, 98%, 100% { opacity: 0; transform: translateY(-12px); }
      26%, 94% { opacity: 1; transform: translateY(0); }
    }

    /* A gold pulse travels down each stack, leaving its domain color behind. */
    .ft-medicine { --from: 390px; --delay: 0s; --start: 36%; --paper: #c2dcb2; --edge: #52754e; --ink: #315736; }
    .ft-law { --from: 0px; --delay: 2s; --start: 47.11%; --paper: #d7c3e8; --edge: #76548e; --ink: #55386b; }
    .ft-finance { --from: -390px; --delay: 4s; --start: 58.22%; --paper: #f3b99e; --edge: #a65e41; --ink: #773c29; }
    .ft-copy { --change: linear(0 0% var(--start), 1 calc(var(--start) + 8%) 100%); }
    .ft-tint { fill: var(--paper); stroke: var(--edge); animation: ft-tint 18s var(--change) infinite; }
    .ft-signal { opacity: 0; fill: #ffd477; stroke: none; animation: ft-signal 18s ease-in-out calc(var(--delay) + var(--layer)) infinite; }
    .ft-plain { opacity: 0; fill: #264964; animation: ft-plain 18s var(--change) infinite; }
    .ft-specialist { fill: var(--ink); animation: ft-specialist 18s var(--change) infinite; }
    @keyframes ft-tint {
      from { fill: #bad7e6; stroke: #426988; }
      to { fill: var(--paper); stroke: var(--edge); }
    }
    @keyframes ft-signal {
      0%, 32%, 39%, 100% { opacity: 0; }
      35% { opacity: .95; }
    }
    @keyframes ft-plain {
      0% { opacity: 1; }
      40%, 100% { opacity: 0; }
    }
    @keyframes ft-specialist {
      0%, 40% { opacity: 0; }
      80%, 100% { opacity: 1; }
    }
    [data-motion="reduced"] .ft-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.ft-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="ft-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="ft-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="ft-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="ft-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="ft-pencil" x="-4%" y="-12%" width="108%" height="128%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="ft-box" d="M-151-35Q-8-38 151-35Q169-35 169-17L168 17Q168 35 151 35Q13 38-151 35Q-169 35-169 17L-169-17Q-169-34-151-35Z"/>
    <g id="ft-layer">
      <use href="#ft-box" stroke-width="3.5"/>
      <use href="#ft-box" stroke="none" fill="url(#ft-shade)"/>
    </g>
    <g id="ft-stack" filter="url(#ft-pencil)">
      <use href="#ft-box" y="6" fill="#796043" stroke="none" opacity=".23"/>
      <use href="#ft-layer" transform="translate(0 -46) rotate(-.5)"/>
      <use href="#ft-layer" transform="translate(0 -23) rotate(.4)"/>
      <use href="#ft-layer"/>
    </g>
    <path id="ft-sheet" d="M-46-53Q-9-55 21-53L47-29 46 53Q-6 55-46 53Z" stroke-width="3" stroke-linejoin="round"/>
    <g id="ft-docs" stroke="#895f3d" stroke-linejoin="round" stroke-linecap="round">
      <use href="#ft-sheet" transform="translate(-12 1) rotate(-10)" fill="#edd3a9"/>
      <use href="#ft-sheet" transform="translate(12 1) rotate(9)" fill="#f3dfb9"/>
      <use href="#ft-sheet" fill="#fff5df"/>
      <path d="M21-53L20-28 47-29Z" stroke-width="3" fill="#f4d28e"/>
      <path d="M-29 25L29 24M-29 38L17 37" fill="none" stroke="#a27e5c" stroke-width="4"/>
    </g>
    <path id="ft-down" d="M0 0L1 36M-11 24L1 36 13 24" fill="none" stroke="#986a39" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </defs>

  <rect width="1200" height="650" fill="url(#ft-paper)"/>
  <rect width="1200" height="650" fill="url(#ft-grid)"/>
  <g class="ft-branches" stroke="#426988" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <path d="M600 134V198L588 186M600 198L612 186"/>
    <path d="M600 143Q600 162 577 162L236 163Q210 163 210 184V198L198 186M210 198L222 186"/>
    <path d="M600 143Q600 162 623 162L965 163Q990 163 990 184V198L978 186M990 198L1002 186"/>
  </g>

  <g class="ft-data">
    <g transform="translate(210 270)" filter="url(#ft-pencil)">
      <use href="#ft-docs"/>
      <path d="M-10-37H8V-22H24V-4H8V12H-10V-4H-26V-22H-10Z" fill="#99c28c" stroke="#426a42" stroke-width="3.5" stroke-linejoin="round"/>
    </g>
    <g transform="translate(600 270)" filter="url(#ft-pencil)">
      <use href="#ft-docs"/>
      <g fill="#d7bdeb" stroke="#674785" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
        <path d="M0-38V12M-14 12H14M-24-29H24M-31-7L-21-29-11-7M11-7L21-29 31-7" fill="none"/>
        <path d="M-34-7H-8Q-21 13-34-7ZM8-7H34Q21 13 8-7Z"/>
      </g>
    </g>
    <g transform="translate(990 270)" filter="url(#ft-pencil)">
      <use href="#ft-docs"/>
      <g fill="#edaa83" stroke="#9d512d" stroke-width="3" stroke-linejoin="round">
        <path d="M-29 12V-5H-17V12ZM-8 12V-17H4V12ZM13 12V-30H25V12Z"/>
      </g>
    </g>
    <text x="210" y="375">Medical texts</text>
    <text x="600" y="375">Legal documents</text>
    <text x="990" y="375">Financial reports</text>
    <use href="#ft-down" x="210" y="392"/>
    <use href="#ft-down" x="600" y="392"/>
    <use href="#ft-down" x="990" y="392"/>
  </g>

  <g class="ft-medicine" transform="translate(210 525)">
    <g class="ft-copy">
      <use href="#ft-stack" class="ft-tint"/>
      <use href="#ft-box" class="ft-signal" style="--layer: 0s" y="-46"/>
      <use href="#ft-box" class="ft-signal" style="--layer: .3s" y="-23"/>
      <use href="#ft-box" class="ft-signal" style="--layer: .6s"/>
      <text class="ft-plain" y="13">Copy</text>
      <text class="ft-specialist" y="13">Medical model</text>
    </g>
  </g>
  <g class="ft-law" transform="translate(600 525)">
    <g class="ft-copy">
      <use href="#ft-stack" class="ft-tint"/>
      <use href="#ft-box" class="ft-signal" style="--layer: 0s" y="-46"/>
      <use href="#ft-box" class="ft-signal" style="--layer: .3s" y="-23"/>
      <use href="#ft-box" class="ft-signal" style="--layer: .6s"/>
      <text class="ft-plain" y="13">Copy</text>
      <text class="ft-specialist" y="13">Legal model</text>
    </g>
  </g>
  <g class="ft-finance" transform="translate(990 525)">
    <g class="ft-copy">
      <use href="#ft-stack" class="ft-tint"/>
      <use href="#ft-box" class="ft-signal" style="--layer: 0s" y="-46"/>
      <use href="#ft-box" class="ft-signal" style="--layer: .3s" y="-23"/>
      <use href="#ft-box" class="ft-signal" style="--layer: .6s"/>
      <text class="ft-plain" y="13">Copy</text>
      <text class="ft-specialist" y="13">Finance model</text>
    </g>
  </g>
  <use href="#ft-stack" transform="translate(600 95) scale(1.38 1)" fill="#bad7e6" stroke="#426988"/>
  <text class="ft-source" x="600" y="110">Pre-trained model</text>
  <path d="M35 588Q530 584 1160 589" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
  <text class="ft-note" x="588" y="630">One pre-trained model can be adapted to different domains.</text>
  <rect width="1200" height="650" filter="url(#ft-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};