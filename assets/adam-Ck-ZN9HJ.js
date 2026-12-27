var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="adam-notes"
     role="img" aria-labelledby="adam-title adam-description">
  <title id="adam-title">Finding the right step</title>
  <desc id="adam-description">Two weights determine the position on each map. Loss decreases toward the gold star. From identical starting weights, gradient descent zigzags across the valley while Adam adjusts each weight’s step size. In this example Adam gets closer to the minimum after twelve steps.</desc>
  <style>
    .adam-notes { display: block; width: 100%; fill: #492e1d; font: bold 43px 'Fraunces', Georgia, serif; }
    .adam-notes .adam-note { font: italic 36px Georgia, serif; }
    /* Each stop is the fraction of total path length reached after another update.
       Keep the two clocks in sync even as the distance per step changes. */
    .adam-gd {
      --pace: linear(0 0% 10%, .194 15.5%, .3535 21%, .4844 26.5%, .5923 32%, .6816 37.5%,
                     .7563 43%, .8179 48.5%, .869 54%, .9112 59.5%, .9466 65%, .9758 70.5%, 1 76% 100%);
    }
    .adam-adaptive {
      --pace: linear(0 0% 10%, .1099 15.5%, .2197 21%, .3241 26.5%, .4233 32%, .511 37.5%,
                     .5898 43%, .6629 48.5%, .733 54%, .8019 59.5%, .8706 65%, .9365 70.5%, 1 76% 100%);
    }
    .adam-trace { animation: adam-reset 19s ease-in-out infinite; }
    .adam-line { stroke-dasharray: 1 2; animation: adam-draw 19s var(--pace) infinite; }
    .adam-tip { stroke-dasharray: .0001 2; stroke-dashoffset: -.9999; animation: adam-move 19s var(--pace) infinite; }
    @keyframes adam-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
    @keyframes adam-move { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -.9999; } }
    @keyframes adam-reset {
      0%, 100% { opacity: 0; }
      4%, 95% { opacity: 1; }
    }
    .adam-intro { opacity: 0; animation: adam-intro 19s ease-in-out infinite; }
    .adam-caption { animation: adam-caption 19s ease-in-out infinite; }
    @keyframes adam-intro {
      0%, 30%, 100% { opacity: 1; }
      33%, 97% { opacity: 0; }
    }
    @keyframes adam-caption {
      0%, 33%, 97%, 100% { opacity: 0; }
      36%, 94% { opacity: 1; }
    }
    [data-motion="reduced"] .adam-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.adam-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="adam-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="adam-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="adam-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="adam-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="adam-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".082" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="4" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="adam-frame" d="M54 101Q277 98 553 101Q577 100 576 123L575 502Q574 524 552 524Q285 526 54 523Q31 524 32 500L33 123Q33 102 54 101Z"/>
    <clipPath id="adam-crop"><use href="#adam-frame"/></clipPath>
    <path id="adam-star" d="M0-29Q5-5 27 0Q5 5 0 29Q-5 5-27 0Q-5-5 0-29Z"
          fill="#ffc545" stroke="#95550e" stroke-width="3.5" stroke-linejoin="round"/>

    <!-- L(x,y) = (x² + 18y²)/2. Rotate the finished drawing, including both
         axes, by 26 degrees. One weight unit is 325 drawing units. -->
    <g id="adam-map">
      <use href="#adam-frame" y="6" fill="#946539" opacity=".22"/>
      <g filter="url(#adam-pencil)">
        <g clip-path="url(#adam-crop)">
          <use href="#adam-frame" fill="#fbe8c7"/>
          <g transform="translate(397 368) rotate(26)" stroke="#678295" stroke-width="2.8" stroke-opacity=".75">
            <ellipse rx="800" ry="188.6" fill="#ebead6"/>
            <ellipse rx="675" ry="159.1" fill="#dee7db"/>
            <ellipse rx="550" ry="129.6" fill="#cedfdc"/>
            <ellipse rx="425" ry="100.2" fill="#bcd6dc"/>
            <ellipse rx="300" ry="70.7" fill="#afcddd"/>
            <ellipse rx="175" ry="41.2" fill="#9dbfd5"/>
          </g>
          <use href="#adam-frame" fill="url(#adam-shade)" opacity=".55"/>
          <use href="#adam-frame" fill="url(#adam-grid)" opacity=".52"/>
        </g>
        <use href="#adam-frame" fill="none" stroke="#956c47" stroke-width="3.5"/>
      </g>
      <circle cx="145" cy="144" r="13" fill="#fff6de" stroke="#573d2c" stroke-width="4"/>
      <circle cx="397" cy="368" r="34" fill="#fff2b0" opacity=".72"/>
      <use href="#adam-star" x="397" y="368"/>
    </g>

    <!-- Twelve full-gradient updates from (-1, -.28), rounded to the closest
         drawing unit. GD learning rate 1.82/18. Adam learning rate .09,
         betas (.9, .999), bias correction and epsilon 1e-8. -->
    <path id="adam-descent" pathLength="1" d="M-325-91L-292 75 -263-61 -236 50 -212-41 -191 34 -171-28 -154 23 -139-19 -125 15 -112-13 -101 10 -90-8"/>
    <path id="adam-steps" pathLength="1" d="M-325-91L-296-62 -267-33 -238-7 -209 16 -181 33 -153 42 -126 46 -100 43 -75 37 -51 28 -29 17 -8 6"/>
  </defs>
  <rect width="1200" height="650" fill="url(#adam-paper)"/>
  <rect width="1200" height="650" fill="url(#adam-grid)"/>
  <g text-anchor="middle">
    <path d="M96 54Q272 48 511 54L505 73Q273 70 91 75Z" fill="#efac85" opacity=".68" filter="url(#adam-pencil)"/>
    <path d="M817 54Q894 48 976 54L970 73Q900 70 812 75Z" fill="#a8c795" opacity=".86" filter="url(#adam-pencil)"/>
    <text x="304" y="67">Gradient descent</text>
    <text x="896" y="67">Adam</text>
  </g>
  <use href="#adam-map"/>
  <use href="#adam-map" x="592"/>
  <g class="adam-trace" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <g class="adam-gd" transform="translate(397 368) rotate(26)" stroke="#b54d29">
      <use href="#adam-descent" class="adam-line" stroke="#fff6dc" stroke-width="13"/>
      <use href="#adam-descent" class="adam-line" stroke-width="7.5"/>
      <use href="#adam-descent" class="adam-tip" stroke="#fff6dc" stroke-width="34"/>
      <use href="#adam-descent" class="adam-tip" stroke-width="24"/>
    </g>
    <g class="adam-adaptive" transform="translate(989 368) rotate(26)" stroke="#346944">
      <use href="#adam-steps" class="adam-line" stroke="#fff6dc" stroke-width="13"/>
      <use href="#adam-steps" class="adam-line" stroke-width="7.5"/>
      <use href="#adam-steps" class="adam-tip" stroke="#fff6dc" stroke-width="34"/>
      <use href="#adam-steps" class="adam-tip" stroke-width="24"/>
    </g>
  </g>
  <g class="adam-note">
    <circle cx="403" cy="561" r="12" fill="#fff6de" stroke="#573d2c" stroke-width="4"/>
    <text x="431" y="573">Start</text>
    <use href="#adam-star" transform="translate(626 561) scale(.75)"/>
    <text x="660" y="573">Lowest loss</text>
    <path d="M35 590Q530 586 1160 591" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10" fill="none"/>
    <text class="adam-intro" x="600" y="631" text-anchor="middle">Both optimizers start with the same two weights.</text>
    <text class="adam-caption" x="600" y="631" text-anchor="middle">Adam adapts the step size for each weight.</text>
  </g>
  <rect width="1200" height="650" filter="url(#adam-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};