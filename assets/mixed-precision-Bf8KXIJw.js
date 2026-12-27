var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 450" class="mp-notes"
     role="img" aria-labelledby="mp-title mp-description">
  <title id="mp-title">One weight, two versions</title>
  <desc id="mp-description">The model keeps a precise 32-bit weight of 0.750123. A smaller 16-bit copy rounds to 0.75 and goes to the GPU for faster calculations.</desc>
  <style>
    .mp-notes { display: block; width: 100%; fill: #492e1d; font: bold 43px 'Fraunces', Georgia, serif; text-anchor: middle; }
    .mp-number { font-size: 64px; }
    .mp-note { font: italic 37px Georgia, serif; }

    /* Keep both values visible while the highlight follows the arrows. */
    .mp-detail { animation: mp-detail 12s ease-in-out infinite; }
    .mp-flow { opacity: 0; stroke-dasharray: 1; animation: mp-flow 12s ease-in-out infinite; }
    .mp-send { animation-delay: 2.4s; }
    .mp-light { animation: mp-light 12s ease-in-out infinite; }
    @keyframes mp-detail {
      0%, 40%, 100% { opacity: 0; }
      10%, 29% { opacity: 1; }
    }
    @keyframes mp-flow {
      0%, 26% { opacity: 0; stroke-dashoffset: 1; }
      28% { opacity: 1; }
      39%, 43% { opacity: 1; stroke-dashoffset: 0; }
      48%, 100% { opacity: 0; stroke-dashoffset: 0; }
    }
    @keyframes mp-light {
      0%, 57%, 89%, 100% { opacity: 0; }
      66%, 79% { opacity: 1; }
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
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="mp-tile" d="M-59-47Q-9-49 61-47Q75-47 75-31L74 32Q74 47 59 47Q-4 49-60 47Q-75 47-75 30L-75-32Q-75-47-59-47Z" vector-effect="non-scaling-stroke"/>
    <g id="mp-card" filter="url(#mp-pencil)">
      <use href="#mp-tile" y="6" fill="#946539" opacity=".24" stroke="none"/>
      <use href="#mp-tile" stroke-width="1.7"/>
      <use href="#mp-tile" fill="url(#mp-shade)" stroke="none"/>
    </g>
    <g id="mp-pins" stroke="#795333" stroke-width="3" fill="#f3bd64">
      <rect x="-112" y="-10" width="36" height="20" rx="5"/>
      <rect x="76" y="-10" width="36" height="20" rx="5"/>
    </g>
    <g id="mp-cores" stroke-width="3">
      <rect x="-58" y="-15" width="31" height="31" rx="6"/>
      <rect x="-15" y="-15" width="31" height="31" rx="6"/>
      <rect x="28" y="-15" width="31" height="31" rx="6"/>
    </g>
    <path id="mp-round" pathLength="1" d="M465 217Q504 214 540 216L520 199M540 216L518 234"/>
    <path id="mp-calculate" pathLength="1" d="M790 217Q847 214 909 216L888 198M909 216L888 234"/>
  </defs>
  <rect width="1200" height="450" fill="url(#mp-paper)"/>
  <rect width="1200" height="450" fill="url(#mp-grid)"/>

  <text x="244" y="99" fill="#304e6c">32-bit weight</text>
  <text x="663" y="99" fill="#365d3a">16-bit copy</text>
  <g transform="translate(244 216) rotate(-.6)">
    <use href="#mp-card" transform="scale(2.64 1.5)" fill="#b9d8e6" stroke="#416789"/>
    <path class="mp-detail" d="M-1-18Q75-26 155-19L152 31Q68 27-4 32Z" fill="#ffdf91" filter="url(#mp-pencil)"/>
    <text class="mp-number" y="21">0.750123</text>
  </g>
  <g transform="translate(663 216)">
    <use href="#mp-card" transform="scale(1.32 1.5)" fill="#c6ddb6" stroke="#50784f"/>
    <text class="mp-number" y="21">0.75</text>
  </g>
  <g fill="none" stroke="#795333" stroke-linecap="round" stroke-linejoin="round" stroke-width="6">
    <use href="#mp-round"/>
    <use href="#mp-calculate"/>
    <g stroke="#e69817" stroke-width="9">
      <use href="#mp-round" class="mp-flow"/>
      <use href="#mp-calculate" class="mp-flow mp-send"/>
    </g>
  </g>

  <g transform="translate(1045 193)">
    <g filter="url(#mp-pencil)">
      <use href="#mp-pins" y="-89"/><use href="#mp-pins" y="-54"/>
      <use href="#mp-pins" y="-18"/><use href="#mp-pins" y="18"/>
      <use href="#mp-pins" y="54"/><use href="#mp-pins" y="89"/>
      <rect x="-89" y="-117" width="178" height="249" rx="22" fill="#946539" opacity=".36"/>
      <rect x="-89" y="-125" width="178" height="249" rx="22" fill="#a0bcb1" stroke="#3b584e" stroke-width="5"/>
      <rect x="-89" y="-125" width="178" height="249" rx="22" fill="url(#mp-shade)"/>
      <rect x="-71" y="-99" width="142" height="198" rx="14" fill="#455961" stroke="#29393d" stroke-width="4"/>
      <g fill="#809ba0" stroke="#263c40">
        <use href="#mp-cores" y="-63"/><use href="#mp-cores" y="63"/>
      </g>
      <g class="mp-light" fill="#ffda79" stroke="#a26d26">
        <use href="#mp-cores" y="-63"/><use href="#mp-cores" y="63"/>
      </g>
    </g>
    <text fill="#fff3d4" y="14">GPU</text>
  </g>
  <path d="M35 360Q530 356 1160 361" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10" fill="none"/>
  <text class="mp-note" x="577" y="416">Keep small changes in 32-bit. Use 16-bit for speed.</text>
  <rect width="1200" height="450" filter="url(#mp-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};