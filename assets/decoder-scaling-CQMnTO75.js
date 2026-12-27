var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="ds-notes"
     role="img" aria-labelledby="ds-title ds-description">
  <title id="ds-title">Scaling a Transformer decoder</title>
  <desc id="ds-description">Four decoder stacks grow taller and wider. Each blue block represents six layers. From left to right, the decoders have 12, 24, 36 and 48 layers, with 117 million, 345 million, 762 million and 1.5 billion parameters.</desc>
  <style>
    .ds-notes { display: block; width: 100%; fill: #492e1d; font: bold 48px 'Fraunces', Georgia, serif; text-anchor: middle; }
    .ds-notes .ds-unit { font-size: 40px; }
    .ds-notes .ds-note { font: italic 35px Georgia, serif; }

    /* Give each stack three seconds. All layers share a clock so they
       stay in place together during the final hold and fade. */
    .ds-build {
      animation: ds-layer 17s linear(0 0% var(--at), .8 calc(var(--at) + 1.6%), 1 calc(var(--at) + 2.5%) 100%) infinite;
    }
    .ds-mark { animation-name: ds-highlight; }
    .ds-stacks { animation: ds-reset 17s ease-in-out infinite; }
    @keyframes ds-layer {
      from { opacity: .14; transform: translateY(-8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes ds-highlight {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }
    @keyframes ds-reset {
      0%, 100% { opacity: 0; }
      3%, 96% { opacity: 1; }
    }
    [data-motion="reduced"] .ds-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.ds-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="ds-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="ds-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="ds-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="ds-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="ds-pencil" x="-4%" y="-12%" width="108%" height="132%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="ds-box" vector-effect="non-scaling-stroke"
          d="M-112-20Q-21-22 113-20Q125-20 125-10L124 11Q124 20 112 20Q11 22-114 20Q-125 20-125 10L-125-10Q-125-20-112-20Z"/>
    <g id="ds-layer" filter="url(#ds-pencil)">
      <use href="#ds-box" y="5" fill="#796043" opacity=".23"/>
      <use href="#ds-box" fill="#bad7e6" stroke="#426988" stroke-width="1.6"/>
      <use href="#ds-box" fill="url(#ds-shade)"/>
    </g>
    <path id="ds-gold" filter="url(#ds-pencil)" fill="#ffcf70"
          d="M-91-11Q-14-17 92-12L85-1 94 11Q17 8-94 15L-87 3Z"/>
  </defs>

  <rect width="1200" height="650" fill="url(#ds-paper)"/>
  <rect width="1200" height="650" fill="url(#ds-grid)"/>

  <!-- Widths follow the paper's hidden dimensions (768, 1024, 1280, 1600).
       One block per six decoder layers keeps the comparison legible on a phone. -->
  <g class="ds-stacks">
    <g transform="translate(124 413) scale(.66 1)">
      <use href="#ds-layer" class="ds-build" style="--at: 2%"/>
      <use href="#ds-layer" class="ds-build" style="--at: 8%" y="-52"/>
    </g>
    <g transform="translate(354 413) scale(.88 1)">
      <use href="#ds-layer" class="ds-build" style="--at: 18%"/>
      <use href="#ds-layer" class="ds-build" style="--at: 21.5%" y="-52"/>
      <use href="#ds-layer" class="ds-build" style="--at: 25%" y="-104"/>
      <use href="#ds-layer" class="ds-build" style="--at: 28.5%" y="-156"/>
    </g>
    <g transform="translate(639 413) scale(1.1 1)">
      <use href="#ds-layer" class="ds-build" style="--at: 35%"/>
      <use href="#ds-layer" class="ds-build" style="--at: 37.5%" y="-52"/>
      <use href="#ds-layer" class="ds-build" style="--at: 40%" y="-104"/>
      <use href="#ds-layer" class="ds-build" style="--at: 42.5%" y="-156"/>
      <use href="#ds-layer" class="ds-build" style="--at: 45%" y="-208"/>
      <use href="#ds-layer" class="ds-build" style="--at: 47.5%" y="-260"/>
    </g>
    <g transform="translate(986 413) scale(1.375 1)">
      <use href="#ds-layer" class="ds-build" style="--at: 53%"/>
      <use href="#ds-layer" class="ds-build" style="--at: 55%" y="-52"/>
      <use href="#ds-layer" class="ds-build" style="--at: 57%" y="-104"/>
      <use href="#ds-layer" class="ds-build" style="--at: 59%" y="-156"/>
      <use href="#ds-layer" class="ds-build" style="--at: 61%" y="-208"/>
      <use href="#ds-layer" class="ds-build" style="--at: 63%" y="-260"/>
      <use href="#ds-layer" class="ds-build" style="--at: 65%" y="-312"/>
      <use href="#ds-layer" class="ds-build" style="--at: 67%" y="-364"/>
    </g>
    <g transform="translate(124 488) rotate(-1)"><use href="#ds-gold" class="ds-build ds-mark" style="--at: 12%"/></g>
    <g transform="translate(354 488) rotate(.6)"><use href="#ds-gold" class="ds-build ds-mark" style="--at: 31%"/></g>
    <g transform="translate(639 488) rotate(-.8)"><use href="#ds-gold" class="ds-build ds-mark" style="--at: 50%"/></g>
    <g transform="translate(986 488) rotate(.4)"><use href="#ds-gold" class="ds-build ds-mark" style="--at: 69%"/></g>
  </g>
  <g transform="translate(0 496)">
    <text x="124">117M</text><text x="354">345M</text>
    <text x="639">762M</text><text x="986">1.5B</text>
  </g>
  <text class="ds-unit" x="600" y="556">Parameters</text>
  <path d="M35 584Q530 580 1160 585" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10" fill="none"/>
  <text class="ds-note" x="600" y="627">More layers and wider layers mean more parameters.</text>
  <rect width="1200" height="650" filter="url(#ds-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};