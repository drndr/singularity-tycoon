var e=[{letter:`A`,words:`I took my money to the bank.`,x:2,y:7},{letter:`B`,words:`I deposited some cash.`,x:4,y:8},{letter:`C`,words:`I watched the river from the bank.`,x:6,y:2},{letter:`D`,words:`I sat by the water.`,x:8,y:3}],t=`<g stroke="#46301f" stroke-linecap="round">
  <path d="M12 12l18 18" stroke-width="15"/><path d="M12 12l18 18" stroke="#c07e43" stroke-width="8"/>
  <circle r="23" fill="#ffda79" stroke-width="4"/><circle r="17" fill="#fff9dc" stroke-width="2"/>
  <path d="M-11 0q1-9 10-11" stroke="white" stroke-width="6" fill="none"/>
</g>`;function n(n){let r=n===`search`,i=r?168:93,a=r?40:46,o=1170-a*10,s=e.map(({letter:e,words:n,x:s,y:c},l)=>{let u=i+(l+.5)*a*2.5,d=o+s*a,f=i+(10-c)*a,p=`<circle r="27" stroke-width="3"/><text y="11" text-anchor="middle">${e}</text>`;return`<g class="${l<2?`mm-money`:`mm-water`}" style="--delay:${l*(r?1.4:1)}s">
      <g transform="translate(0 ${u})">
        <rect x="26" y="-39" width="${r?711:548}" height="84" rx="14" fill="#a87d45" opacity=".24"/>
        <rect x="26" y="-43" width="${r?711:548}" height="84" rx="14" fill="#fffaf0" stroke="#b99564" stroke-width="2.5"/>
        ${r?`<g class="mm-read">
          <rect x="26" y="-43" width="711" height="84" rx="14" stroke="#bf8026" stroke-width="4" fill="#ffdf92"/>
          <g transform="translate(679 -3) scale(.9)">${t}</g>
        </g>`:`<g class="mm-numbers">
          <path d="M579 0h105l-12-10m12 10-12 10" fill="none" stroke="#946a3f" stroke-width="4"/>
          <text x="635" y="-13" text-anchor="middle">[${s}, ${c}]</text>
        </g>`}
        <g class="mm-badge" transform="translate(70 0)">${p}</g>
        <text class="mm-words" x="108" y="10">${n.replace(`bank`,`<tspan>bank</tspan>`)}</text>
      </g>
      <g transform="translate(${d} ${f})">
        <g class="mm-point" style="--dx:${665-d}px;--dy:${u-f}px">${p}</g>
      </g>
    </g>`});return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="meaning-map mm-${n}" role="img" aria-labelledby="mm-title mm-desc">
    <title id="mm-title">${r?`Searching by meaning`:`A map of meaning`}</title>
    <desc id="mm-desc">${r?`Where can I deposit my savings? BERT reads the question with each of four sentences. SBERT places the question on a saved map in one pass. The two closest sentences are about depositing money.`:`Each sentence becomes a pair of numbers on this example map. Taking money to the bank lands near depositing cash. Watching the river from the bank lands near sitting by the water.`}</desc>
    <defs>
      <pattern id="mm-grid" patternUnits="userSpaceOnUse" width="40" height="40">
        <path d="M0 40V0H40" fill="none" stroke="#bb9668" stroke-opacity=".46" stroke-width="2.5"/>
      </pattern>
      <linearGradient id="mm-page" x2="0" y2="1"><stop stop-color="#fff5df"/><stop offset="1" stop-color="#f2dfb9"/></linearGradient>
    </defs>
    <rect width="1200" height="650" fill="url(#mm-page)"/>
    ${r?`<rect x="185" y="16" width="830" height="78" fill="#fffaf0" stroke="#946a3f" stroke-width="3" rx="39"/>
      <g transform="translate(239 51) scale(.9)">${t}</g>
      <text x="627" y="68" text-anchor="middle" font-size="39">Where can I deposit my savings?</text>`:``}
    <g transform="translate(0 ${i-30})" text-anchor="middle" font-size="39">
      <path d="M48 -6Q300 -13 550 -8l-11 20Q298 8 42 17Z" fill="#f3bf85" transform="translate(${r?80:50} 0)"/>
      <path d="M755 -8Q944 -15 1167 -7l-8 20Q910 9 752 17Z" fill="#b9d5d9"/>
      <text x="${r?380:350}">${r?`BERT · 4 passes`:`From words to numbers`}</text>
      <text x="959">${r?`SBERT · 1 new pass`:`A map of meaning`}</text>
    </g>
    <g transform="translate(${o} ${i}) scale(${a/40})">
      <rect width="400" height="400" rx="16" fill="#fff9e9" stroke="#ae8551" stroke-width="2.5"/>
      <rect width="400" height="400" rx="16" fill="url(#mm-grid)"/>
      <g class="mm-clusters">
        <ellipse cx="120" cy="100" rx="107" ry="70" transform="rotate(-25 120 100)" fill="#ffe4a0" stroke="#b57b26"/>
        <ellipse cx="280" cy="300" rx="107" ry="70" transform="rotate(-25 280 300)" fill="#d2e8eb" stroke="#56849d"/>
        <image href="./art/intro/coins.webp" x="236" y="47" width="149" height="100"/>
        <image href="./art/intro/river.webp" x="10" y="249" width="165" height="100"/>
      </g>
    </g>
    ${s.join(``)}
    ${r?`<g transform="translate(900 288)"><g class="mm-query"><g transform="scale(.77)">${t}<circle r="7" fill="#be7424"/></g></g></g>`:``}
    <text class="mm-caption" x="573" y="618" text-anchor="middle">${r?`Build the map once. Search it again and again.`:`Different words can land close together.`}</text>
  </svg>`}export{n as meaningMap};