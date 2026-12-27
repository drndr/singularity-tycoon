var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="dp-notes"
     role="img" aria-labelledby="dp-title dp-description">
  <title id="dp-title">Dropout during training and prediction</title>
  <desc id="dp-description">Three training examples use the same network. For each one, four different hidden neurons turn grey and their connections disappear. A gold pulse travels through the remaining connections. After training, dropout is switched off and the whole network is available for predictions.</desc>
  <style>
    .dp-notes { display: block; width: 100%; fill: #492e1d; font: bold 39px 'Fraunces', Georgia, serif; }
    .dp-notes .dp-heading { font-size: 43px; }
    .dp-notes .dp-note { font: italic 34px Georgia, serif; }
    .dp-lines { fill: none; stroke: #68513c; stroke-width: 3.2; stroke-opacity: .6; }
    .dp-signal { fill: none; stroke: #e99410; stroke-width: 7; }

    /* Three four-second examples followed by six seconds with dropout disabled. */
    .dp-scene { animation: dp-example 18s ease-in-out infinite; }
    .dp-2 { animation-delay: -14s; opacity: 0; }
    .dp-3 { animation-delay: -10s; opacity: 0; }
    .dp-4 { animation-name: dp-full; opacity: 0; }
    .dp-training { animation: dp-training 18s ease-in-out infinite; }
    @keyframes dp-example {
      0%, 20%, 100% { opacity: 1; }
      22.222%, 97.778% { opacity: 0; }
    }
    @keyframes dp-full {
      0%, 64.444%, 100% { opacity: 0; }
      66.667%, 97.778% { opacity: 1; }
    }
    @keyframes dp-training {
      0%, 64.444%, 100% { opacity: 1; }
      66.667%, 97.778% { opacity: 0; }
    }
    /* Reset the light beyond the edges of the network between passes. */
    .dp-beam { animation: dp-sweep 18s linear infinite; }
    @keyframes dp-sweep {
      0%, 4%, 23%, 26.222%, 45%, 48.444%, 67%, 72%, 100% { transform: translateX(0); }
      18%, 22%, 40.222%, 44%, 62.444%, 66%, 92%, 99% { transform: translateX(1140px); }
      0%, 18%, 26.222%, 40.222%, 48.444%, 62.444%, 72%, 92% { opacity: 1; }
      21%, 24%, 43%, 46%, 65%, 68%, 98%, 100% { opacity: 0; }
    }
    [data-motion="reduced"] .dp-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.dp-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="dp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="dp-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="dp-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="dp-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="dp-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <linearGradient id="dp-light">
      <stop stop-color="white" stop-opacity="0"/>
      <stop offset=".45" stop-color="white"/>
      <stop offset=".65" stop-color="white"/>
      <stop offset="1" stop-color="white" stop-opacity="0"/>
    </linearGradient>
    <mask id="dp-sweep" maskUnits="userSpaceOnUse" x="0" y="140" width="1200" height="440">
      <rect class="dp-beam" x="-60" y="140" width="170" height="440" fill="url(#dp-light)"/>
    </mask>

    <!-- A, B and C are the three sets of hidden neurons. A link belongs to every
         set it touches. Each training pass omits one set and all its links. -->
    <path id="dp-a" d="M147 220Q298 269 449 322M147 220Q298 378 449 541M147 358Q298 341 449 322M147 358Q298 450 449 541
        M147 496Q298 413 449 322M147 496Q298 522 449 541M449 322Q600 288 751 249M449 322Q600 396 751 468
        M449 541Q600 395 751 249M449 541Q600 504 751 468M751 249Q902 262 1053 281M751 249Q902 346 1053 435
        M751 468Q902 370 1053 281M751 468Q902 454 1053 435"/>
    <path id="dp-b" d="M147 220Q298 193 449 176M147 220Q298 345 449 468M147 358Q298 265 449 176M147 358Q298 417 449 468
        M147 496Q298 337 449 176M147 496Q298 478 449 468M449 176Q600 252 751 322M449 176Q600 285 751 395
        M449 468Q600 399 751 322M449 468Q600 432 751 395M751 322Q902 302 1053 281M751 322Q902 375 1053 435
        M751 395Q902 341 1053 281M751 395Q902 414 1053 435"/>
    <path id="dp-c" d="M147 220Q298 237 449 249M147 220Q298 313 449 395M147 358Q298 309 449 249M147 358Q298 374 449 395
        M147 496Q298 370 449 249M147 496Q298 446 449 395M449 249Q600 216 751 176M449 249Q600 400 751 541
        M449 395Q600 284 751 176M449 395Q600 468 751 541M751 176Q902 234 1053 281M751 176Q902 307 1053 435
        M751 541Q902 409 1053 281M751 541Q902 493 1053 435"/>
    <path id="dp-ab" d="M449 176Q600 209 751 249M449 176Q600 317 751 468M449 322Q600 320 751 322M449 322Q600 364 751 395
        M449 468Q600 356 751 249M449 468Q600 464 751 468M449 541Q600 428 751 322M449 541Q600 471 751 395"/>
    <path id="dp-ac" d="M449 249Q600 248 751 249M449 249Q600 357 751 468M449 322Q600 244 751 176M449 322Q600 429 751 541
        M449 395Q600 327 751 249M449 395Q600 436 751 468M449 541Q600 363 751 176M449 541Q600 536 751 541"/>
    <path id="dp-bc" d="M449 176Q600 176 751 176M449 176Q600 361 751 541M449 249Q600 281 751 322M449 249Q600 324 751 395
        M449 395Q600 360 751 322M449 395Q600 392 751 395M449 468Q600 323 751 176M449 468Q600 508 751 541"/>
    <g id="dp-net-1"><use href="#dp-b"/><use href="#dp-c"/><use href="#dp-bc"/></g>
    <g id="dp-net-2"><use href="#dp-a"/><use href="#dp-c"/><use href="#dp-ac"/></g>
    <g id="dp-net-3"><use href="#dp-a"/><use href="#dp-b"/><use href="#dp-ab"/></g>
    <g id="dp-net-4"><use href="#dp-a"/><use href="#dp-b"/><use href="#dp-c"/><use href="#dp-ab"/><use href="#dp-ac"/><use href="#dp-bc"/></g>

    <path id="dp-circle" d="M-1-28 C16-29 28-17 28-1 C29 15 16 28 1 28 C-15 29-29 16-28 0 C-29-16-16-27-1-28Z"/>
    <g id="dp-neuron">
      <use href="#dp-circle" y="5" fill="#94633c" stroke="none" opacity=".22"/>
      <use href="#dp-circle" stroke-width="3.5"/>
      <use href="#dp-circle" stroke="none" fill="url(#dp-shade)"/>
    </g>
    <g id="dp-off" filter="url(#dp-pencil)">
      <use href="#dp-circle" fill="#d9d4c7" stroke="#847d71" stroke-width="3.5"/>
      <use href="#dp-circle" fill="url(#dp-shade)"/>
      <path d="M-11-12Q0-1 12 11M11-12Q-1 2-12 12" fill="none" stroke="#71685e" stroke-width="6" stroke-linecap="round"/>
    </g>
    <g id="dp-hidden">
      <use href="#dp-neuron" y="176"/><use href="#dp-neuron" y="249"/>
      <use href="#dp-neuron" y="322"/><use href="#dp-neuron" y="395"/>
      <use href="#dp-neuron" y="468"/><use href="#dp-neuron" y="541"/>
    </g>
    <g id="dp-nodes">
      <g fill="#a8cde6" stroke="#456c8d">
        <use href="#dp-neuron" x="147" y="220"/><use href="#dp-neuron" x="147" y="358"/><use href="#dp-neuron" x="147" y="496"/>
      </g>
      <g fill="#b4d2a7" stroke="#50714c">
        <use href="#dp-hidden" x="449"/><use href="#dp-hidden" x="751"/>
      </g>
      <g fill="#ffd478" stroke="#a56a24">
        <use href="#dp-neuron" x="1053" y="281"/><use href="#dp-neuron" x="1053" y="435"/>
      </g>
    </g>
  </defs>

  <rect width="1200" height="650" fill="url(#dp-paper)"/>
  <rect width="1200" height="650" fill="url(#dp-grid)"/>
  <g filter="url(#dp-pencil)">
    <path class="dp-training" fill="#f3b07b" d="M35 46Q125 39 473 42L465 53 478 61Q229 60 32 66L38 59Z"/>
    <path class="dp-scene dp-4" fill="#f3b07b" d="M35 46Q125 39 363 42L355 53 368 61Q229 60 32 66L38 59Z"/>
    <path d="M35 590Q550 586 1160 591" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
  </g>
  <g text-anchor="middle" class="dp-note">
    <text x="147" y="119" fill="#335b7a">Input</text>
    <text x="600" y="119" fill="#395d39">Hidden layers</text>
    <text x="1053" y="119" fill="#895014">Output</text>
    <path d="M477 107L449 108 449 129 M723 107L751 108 751 129" fill="none" stroke="#66835f" stroke-width="3" stroke-linecap="round"/>
  </g>

  <g class="dp-scene dp-1">
    <text class="dp-heading" x="40" y="58">Training example 1</text>
    <use href="#dp-net-1" class="dp-lines"/>
    <use href="#dp-net-1" class="dp-signal" mask="url(#dp-sweep)"/>
  </g>
  <g class="dp-scene dp-2">
    <text class="dp-heading" x="40" y="58">Training example 2</text>
    <use href="#dp-net-2" class="dp-lines"/>
    <use href="#dp-net-2" class="dp-signal" mask="url(#dp-sweep)"/>
  </g>
  <g class="dp-scene dp-3">
    <text class="dp-heading" x="40" y="58">Training example 3</text>
    <use href="#dp-net-3" class="dp-lines"/>
    <use href="#dp-net-3" class="dp-signal" mask="url(#dp-sweep)"/>
  </g>
  <g class="dp-scene dp-4">
    <text class="dp-heading" x="40" y="58">After training</text>
    <use href="#dp-net-4" class="dp-lines"/>
    <use href="#dp-net-4" class="dp-signal" mask="url(#dp-sweep)"/>
  </g>

  <use href="#dp-nodes" filter="url(#dp-pencil)"/>
  <use href="#dp-nodes" mask="url(#dp-sweep)" style="filter: brightness(1.16) saturate(1.35)"/>
  <g class="dp-scene dp-1">
    <use href="#dp-off" x="449" y="322"/><use href="#dp-off" x="449" y="541"/>
    <use href="#dp-off" x="751" y="249"/><use href="#dp-off" x="751" y="468"/>
  </g>
  <g class="dp-scene dp-2">
    <use href="#dp-off" x="449" y="176"/><use href="#dp-off" x="449" y="468"/>
    <use href="#dp-off" x="751" y="322"/><use href="#dp-off" x="751" y="395"/>
  </g>
  <g class="dp-scene dp-3">
    <use href="#dp-off" x="449" y="249"/><use href="#dp-off" x="449" y="395"/>
    <use href="#dp-off" x="751" y="176"/><use href="#dp-off" x="751" y="541"/>
  </g>
  <g class="dp-note dp-training">
    <use href="#dp-off" transform="translate(916 44) scale(.71)"/>
    <text x="954" y="56">Switched off</text>
    <text x="600" y="632" text-anchor="middle">Different neurons are switched off for each training example.</text>
  </g>
  <g class="dp-note dp-scene dp-4">
    <text x="1160" y="56" text-anchor="end">Dropout disabled</text>
    <text x="600" y="632" text-anchor="middle">The full network works together when making predictions.</text>
  </g>
  <rect width="1200" height="650" filter="url(#dp-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};