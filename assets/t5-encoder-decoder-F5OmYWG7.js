var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="t5-notes"
     role="img" aria-labelledby="t5-title t5-description">
  <title id="t5-title">How a T5-style encoder and decoder translate a sentence</title>
  <desc id="t5-description">The encoder reads “Translate to German” and “The movie was really good” together. For each new word, the decoder uses cross-attention to consult the encoder and uses the words it has already generated. The translation builds up to “Der Film war wirklich gut”. The highlighted English words are illustrative.</desc>
  <style>
    .t5-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .t5-notes .t5-note { font: italic 35px Georgia, serif; }
    .t5-notes .t5-stack { font-size: 36px; }

    /* Reveal the two stacks, encode once, then generate five words 2.5 seconds apart. */
    .t5-cover { opacity: 0; animation: t5-cover 20s ease-in-out infinite; }
    .t5-encoder { --start: 240px; animation: t5-open 20s ease-in-out infinite; }
    .t5-decoder { --start: -240px; animation: t5-open 20s ease-in-out infinite; }
    .t5-links { animation: t5-links 20s ease-in-out infinite; }
    @keyframes t5-cover {
      0%, 4%, 100% { opacity: 1; }
      6.5%, 98% { opacity: 0; }
    }
    @keyframes t5-open {
      0%, 5%, 100% { opacity: 0; transform: translateX(var(--start)) scale(.65); }
      8.5%, 97% { opacity: 1; transform: translateX(0) scale(1); }
    }
    @keyframes t5-links {
      0%, 8%, 100% { opacity: 0; }
      10%, 97% { opacity: 1; }
    }
    .t5-read { opacity: 0; fill: #ffe192; animation: t5-read 20s ease-in-out calc(var(--layer) * .55s) infinite; }
    @keyframes t5-read {
      0%, 9%, 14%, 100% { opacity: 0; }
      11.5% { opacity: 1; }
    }

    /* A highlighted source clue, a lavender pulse, then a new output tile. */
    .t5-clue { opacity: 0; animation: t5-clue 20s ease-in-out calc(var(--word) * 2.5s) infinite; }
    .t5-route { opacity: 0; animation: t5-route 20s ease-in-out calc(var(--word) * 2.5s) infinite; }
    @keyframes t5-clue {
      0%, 20%, 32.5%, 100% { opacity: 0; }
      22%, 30% { opacity: 1; }
    }
    @keyframes t5-route {
      0%, 26%, 32.5%, 100% { opacity: 0; }
      27.5%, 30% { opacity: 1; }
    }
    .t5-cross { opacity: 0; stroke-dasharray: .3 1; animation: t5-cross 20s ease-in-out infinite; }
    @keyframes t5-cross {
      0%, 20%, 32.5%, 45%, 57.5%, 70% { opacity: 0; stroke-dashoffset: .3; }
      21%, 33.5%, 46%, 58.5%, 71% { opacity: 1; }
      24%, 36.5%, 49%, 61.5%, 74% { opacity: 1; stroke-dashoffset: -1; }
      25%, 37.5%, 50%, 62.5%, 75%, 100% { opacity: 0; stroke-dashoffset: -1; }
    }
    .t5-write { opacity: 0; fill: #e6cef9; animation: t5-write 20s ease-in-out calc(var(--layer) * .24s) infinite; }
    @keyframes t5-write {
      0%, 23%, 27%, 35.5%, 39.5%, 48%, 52%, 60.5%, 64.5%, 73%, 77%, 100% { opacity: 0; }
      25%, 37.5%, 50%, 62.5%, 75% { opacity: 1; }
    }
    .t5-return { opacity: 0; stroke-dasharray: 1; animation: t5-return 20s ease-in-out infinite; }
    @keyframes t5-return {
      0%, 29%, 41.5%, 54%, 66.5% { stroke-dashoffset: 1; opacity: 0; }
      30%, 42.5%, 55%, 67.5% { opacity: 1; }
      32%, 44.5%, 57%, 69.5% { stroke-dashoffset: 0; opacity: 1; }
      33%, 45.5%, 58%, 70.5%, 100% { stroke-dashoffset: 0; opacity: 0; }
    }

    /* Keep previously generated words in place until the whole diagram resets. */
    .t5-result { animation: var(--reveal) 20s ease-out infinite; }
    @keyframes t5-Der {
      0%, 27.5%, 100% { opacity: 0; transform: translateY(-13px); }
      29.5%, 97% { opacity: 1; transform: translateY(0); }
    }
    @keyframes t5-Film {
      0%, 40%, 100% { opacity: 0; transform: translateY(-13px); }
      42%, 97% { opacity: 1; transform: translateY(0); }
    }
    @keyframes t5-war {
      0%, 52.5%, 100% { opacity: 0; transform: translateY(-13px); }
      54.5%, 97% { opacity: 1; transform: translateY(0); }
    }
    @keyframes t5-wirklich {
      0%, 65%, 100% { opacity: 0; transform: translateY(-13px); }
      67%, 97% { opacity: 1; transform: translateY(0); }
    }
    @keyframes t5-gut {
      0%, 77.5%, 100% { opacity: 0; transform: translateY(-13px); }
      79.5%, 97% { opacity: 1; transform: translateY(0); }
    }
    .t5-reading { opacity: 0; animation: t5-reading 20s ease-in-out infinite; }
    .t5-writing { animation: t5-writing 20s ease-in-out infinite; }
    .t5-done { opacity: 0; animation: t5-done 20s ease-in-out infinite; }
    @keyframes t5-reading {
      0%, 18%, 100% { opacity: 1; }
      20%, 98% { opacity: 0; }
    }
    @keyframes t5-writing {
      0%, 20%, 82%, 100% { opacity: 0; }
      22%, 80% { opacity: 1; }
    }
    @keyframes t5-done {
      0%, 82%, 98%, 100% { opacity: 0; }
      84%, 96% { opacity: 1; }
    }
    [data-motion="reduced"] .t5-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.t5-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="t5-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="t5-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="t5-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="t5-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="t5-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="t5-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="t5-paper-tile" filter="url(#t5-pencil)">
      <use href="#t5-tile" y="6" fill="#a07041" opacity=".22" stroke="none"/>
      <use href="#t5-tile" stroke-width="1.7"/>
      <use href="#t5-tile" fill="url(#t5-shade)" stroke="none"/>
    </g>
    <path id="t5-task" d="M-226-35 Q-18-38 227-35 Q243-35 243-19 L242 19 Q242 35 226 35 Q-12 38-226 35 Q-242 35-242 18 L-243-20 Q-243-35-226-35Z"/>
    <g id="t5-blue" filter="url(#t5-pencil)">
      <use href="#t5-task" y="5" fill="#796043" opacity=".22"/>
      <use href="#t5-task" fill="#bad7e6" stroke="#426988" stroke-width="3"/>
      <use href="#t5-task" fill="url(#t5-shade)"/>
    </g>
    <path id="t5-block" d="M-168-47Q-9-50 169-47Q189-47 189-27L188 28Q188 47 168 47Q24 50-169 47Q-189 47-189 27L-188-29Q-188-47-168-47Z"/>
    <path id="t5-box" d="M-170-28Q-24-31 170-28Q183-28 183-15L182 15Q182 28 169 28Q18 31-170 28Q-183 28-183 15L-183-15Q-183-28-170-28Z"/>
    <g id="t5-layer" filter="url(#t5-pencil)">
      <use href="#t5-box" y="5" fill="#796043" stroke="none" opacity=".23"/>
      <use href="#t5-box" stroke-width="3"/>
      <use href="#t5-box" fill="url(#t5-shade)" stroke="none"/>
    </g>
    <path id="t5-loop" pathLength="1" d="M1087 394C1190 393 1194 260 1087 260L1106 244M1087 260L1104 278"/>
    <path id="t5-bridge" pathLength="1" d="M443 333Q560 329 681 333"/>
  </defs>

  <rect width="1200" height="650" fill="url(#t5-paper)"/>
  <rect width="1200" height="650" fill="url(#t5-grid)"/>
  <g transform="translate(600 49)" text-anchor="middle">
    <use href="#t5-blue" transform="scale(1 .9)"/>
    <text y="13" fill="#264964" font-size="38">Translate to German</text>
  </g>
  <g transform="translate(0 136)" text-anchor="middle">
    <g fill="#fff0d6" stroke="#724728">
      <use href="#t5-paper-tile" transform="translate(178) scale(1.63 .84) rotate(-0.55)"/>
      <use href="#t5-paper-tile" transform="translate(389) scale(2.15 .84) rotate(0.55)"/>
      <use href="#t5-paper-tile" transform="translate(600) scale(1.55 .84) rotate(-0.55)"/>
      <use href="#t5-paper-tile" transform="translate(808) scale(2.12 .84) rotate(0.55)"/>
      <use href="#t5-paper-tile" transform="translate(1026) scale(1.82 .84) rotate(-0.55)"/>
    </g>
    <g fill="#ffda83" stroke="#a9651c">
      <use href="#t5-paper-tile" class="t5-clue" style="--word: 0" transform="translate(178) scale(1.63 .84) rotate(-0.55)"/>
      <use href="#t5-paper-tile" class="t5-clue" style="--word: 0" transform="translate(389) scale(2.15 .84) rotate(0.55)"/>
      <use href="#t5-paper-tile" class="t5-clue" style="--word: 1" transform="translate(389) scale(2.15 .84) rotate(0.55)"/>
      <use href="#t5-paper-tile" class="t5-clue" style="--word: 2" transform="translate(600) scale(1.55 .84) rotate(-0.55)"/>
      <use href="#t5-paper-tile" class="t5-clue" style="--word: 3" transform="translate(808) scale(2.12 .84) rotate(0.55)"/>
      <use href="#t5-paper-tile" class="t5-clue" style="--word: 4" transform="translate(1026) scale(1.82 .84) rotate(-0.55)"/>
    </g>
    <text x="178" y="14">The</text>
    <text x="389" y="14">movie</text>
    <text x="600" y="14">was</text>
    <text x="808" y="14">really</text>
    <text x="1026" y="14">good</text>
  </g>
  <g class="t5-cover" transform="translate(600 326)" text-anchor="middle">
    <g filter="url(#t5-pencil)">
      <use href="#t5-block" y="6" fill="#796043" opacity=".22"/>
      <use href="#t5-block" fill="#d9c8e6" stroke="#745687" stroke-width="3.5"/>
      <use href="#t5-block" fill="url(#t5-shade)"/>
    </g>
    <text y="15" font-size="43" fill="#543968">Model</text>
  </g>

  <g transform="translate(240 326)" text-anchor="middle" class="t5-stack">
    <g class="t5-encoder" fill="#294c3a">
      <g transform="translate(0 -67) rotate(-0.32)">
        <use href="#t5-layer" fill="#bed6b6" stroke="#527656"/>
        <use href="#t5-box" class="t5-read" style="--layer: 0"/>
        <text y="12">Encoder layer</text>
      </g>
      <g transform="translate(0 0) rotate(0.26)">
        <use href="#t5-layer" fill="#bed6b6" stroke="#527656"/>
        <use href="#t5-box" class="t5-read" style="--layer: 1"/>
        <text y="12">Encoder layer</text>
      </g>
      <g transform="translate(0 67) rotate(-0.2)">
        <use href="#t5-layer" fill="#bed6b6" stroke="#527656"/>
        <use href="#t5-box" class="t5-read" style="--layer: 2"/>
        <text y="12">Encoder layer</text>
      </g>
    </g>
  </g>
  <g transform="translate(887 326)" text-anchor="middle" class="t5-stack">
    <g class="t5-decoder" fill="#264964">
      <g transform="translate(0 -67) rotate(-0.32)">
        <use href="#t5-layer" fill="#bad7e6" stroke="#426988"/>
        <use href="#t5-box" class="t5-write" style="--layer: 0"/>
        <text y="12">Decoder layer</text>
      </g>
      <g transform="translate(0 0) rotate(0.26)">
        <use href="#t5-layer" fill="#bad7e6" stroke="#426988"/>
        <use href="#t5-box" class="t5-write" style="--layer: 1"/>
        <text y="12">Decoder layer</text>
      </g>
      <g transform="translate(0 67) rotate(-0.2)">
        <use href="#t5-layer" fill="#bad7e6" stroke="#426988"/>
        <use href="#t5-box" class="t5-write" style="--layer: 2"/>
        <text y="12">Decoder layer</text>
      </g>
    </g>
  </g>

  <g class="t5-links" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M102 187Q100 198 116 198L217 199Q240 199 240 220M1114 187Q1116 199 1098 198Q705 195 261 199Q240 199 240 220L228 208M240 220L252 208"
          stroke="#527656" stroke-width="4.5"/>
    <use href="#t5-bridge" stroke="#bb9ace" stroke-width="9"/>
    <path d="M658 317L685 333 658 350" stroke="#84569d" stroke-width="7"/>
    <use href="#t5-bridge" class="t5-cross" stroke="#8d51bc" stroke-width="15"/>
    <text class="t5-note" x="563" y="302" text-anchor="middle" fill="#67417d">Cross-attention</text>
    <use href="#t5-loop" stroke="#b37c3d" stroke-width="5"/>
    <use href="#t5-loop" class="t5-return" stroke="#f1ad32" stroke-width="9"/>
    <g stroke="#a9651c" stroke-width="4.5">
      <path class="t5-route" style="--word: 0" d="M887 433C887 461 178 434 178 468L167 456M178 468L189 456"/>
      <path class="t5-route" style="--word: 1" d="M887 433C887 461 378 434 378 468L367 456M378 468L389 456"/>
      <path class="t5-route" style="--word: 2" d="M887 433C887 461 574 434 574 468L563 456M574 468L585 456"/>
      <path class="t5-route" style="--word: 3" d="M887 433C887 461 798 434 798 468L787 456M798 468L809 456"/>
      <path class="t5-route" style="--word: 4" d="M887 433C887 461 1026 434 1026 468L1015 456M1026 468L1037 456"/>
    </g>
  </g>
  <g text-anchor="middle" transform="translate(0 519)" fill="#ffd373" stroke="#a9651c">
    <g class="t5-result" style="--reveal: t5-Der">
      <use href="#t5-paper-tile" transform="translate(178) scale(1.63 .84) rotate(-0.55)"/>
      <text x="178" y="14" fill="#492e1d" stroke="none">Der</text>
    </g>
    <g class="t5-result" style="--reveal: t5-Film">
      <use href="#t5-paper-tile" transform="translate(378) scale(1.96 .84) rotate(0.55)"/>
      <text x="378" y="14" fill="#492e1d" stroke="none">Film</text>
    </g>
    <g class="t5-result" style="--reveal: t5-war">
      <use href="#t5-paper-tile" transform="translate(574) scale(1.55 .84) rotate(-0.55)"/>
      <text x="574" y="14" fill="#492e1d" stroke="none">war</text>
    </g>
    <g class="t5-result" style="--reveal: t5-wirklich">
      <use href="#t5-paper-tile" transform="translate(798) scale(2.52 .84) rotate(0.55)"/>
      <text x="798" y="14" fill="#492e1d" stroke="none">wirklich</text>
    </g>
    <g class="t5-result" style="--reveal: t5-gut">
      <use href="#t5-paper-tile" transform="translate(1026) scale(1.61 .84) rotate(-0.55)"/>
      <text x="1026" y="14" fill="#492e1d" stroke="none">gut</text>
    </g>
  </g>
  <path d="M35 584Q530 580 1160 585" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10" fill="none"/>
  <g class="t5-note" text-anchor="middle">
    <text class="t5-reading" x="600" y="627">The encoder reads the entire input in both directions.</text>
    <text class="t5-writing" x="600" y="627">Cross-attention lets the decoder refer back to the input.</text>
    <text class="t5-done" x="600" y="627">The encoder reads. The decoder writes.</text>
  </g>
  <rect width="1200" height="650" filter="url(#t5-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`;export{e as default};