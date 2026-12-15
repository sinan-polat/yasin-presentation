// Ottekantede stjerner og et spidsbuet felt til suraens titel.
const repeat = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
const flower = `<g fill="none" stroke="currentColor">
${repeat(8,i=>`<path transform="rotate(${i*45})" d="M0 -39 L9 -22 L0 -10 L-9 -22 Z M0 -39 L15 -36 L16 -16 L36 -15 L39 0"/>`)}
<circle r="7" fill="currentColor"/></g>`;
export const arch = `<svg class="mihrab" viewBox="0 0 480 530" aria-hidden="true" fill="none" stroke="currentColor">
<defs>
<pattern id="tile" width="80" height="80" patternUnits="userSpaceOnUse"><g transform="translate(40 40)">${flower}</g></pattern>
<path id="arch" pathLength="1" d="M48 492 V243 Q48 144 162 95 Q226 66 240 34 Q254 66 318 95 Q432 144 432 243 V492 Z"/>
</defs>
<path class="tiles" fill="url(#tile)" opacity=".34" stroke="none" fill-rule="evenodd" d="M24 18 H456 V512 H24 Z M48 492 V243 Q48 144 162 95 Q226 66 240 34 Q254 66 318 95 Q432 144 432 243 V492 Z"/>
<rect class="draw" pathLength="1" x="17" y="12" width="446" height="506" rx="3"/><rect class="draw" pathLength="1" x="23" y="18" width="434" height="494" opacity=".7"/>
<use class="draw" href="#arch" stroke-width="2"/><use class="draw late" href="#arch" transform="translate(10 17) scale(.958 .95)"/>
<g transform="translate(240 118) scale(.79)"><g class="spin">${flower}</g></g>
<path class="draw late" pathLength="1" d="M117 421H217L229 414L240 421L251 414L263 421H363 M117 425H217L229 432L240 425L251 432L263 425H363"/>
${[48,432].map((x,i)=>`<g transform="translate(${x} 490) scale(.49)" fill="#093d35"><g class="spin ${i?'':'back'}"><circle r="42"/>${flower}</g></g>`).join('')}
</svg>`;

// Fladedækkende mønster bag alle skærme. Glider langsomt diagonalt.
export const pattern = `<svg class="pattern" aria-hidden="true"><defs>
<pattern id="bgtile" width="96" height="96" patternUnits="userSpaceOnUse">
<g transform="translate(48 48) scale(.86)" stroke-width="1.1">${flower}</g>
${[[0,0],[96,0],[0,96],[96,96]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.42)" stroke-width="2.2">${flower}</g>`).join('')}
<path d="M48 14 L48 0 M48 82 L48 96 M14 48 L0 48 M82 48 L96 48" stroke="currentColor" stroke-width="1"/>
</pattern></defs><rect width="100%" height="100%" fill="url(#bgtile)"/></svg>`;

// Små funklende stjerner langs kanterne på de grønne skærme.
const pts = [[5,16,1],[11,70,.7],[17,34,.5],[8,90,.8],[27,8,.6],[22,94,.5],[73,92,.6],[78,7,.7],[86,30,.9],[93,62,1],[89,86,.6],[96,12,.5],[40,4,.45],[62,96,.45]];
export const sky = '<div class="sky" aria-hidden="true">' +
  pts.map(([x,y,s],i)=>`<i style="left:${x}%;top:${y}%;--s:${s};--d:${(i*1.9)%9}s"></i>`).join('') + '</div>';

// Ornamental skillelinje med en ottetakket stjerne i midten.
export const divider = `<div class="divider" aria-hidden="true"><svg viewBox="0 0 260 24" fill="none" stroke="currentColor">
<path class="lineL" d="M8 12 H104 M20 8 H96 M20 16 H96"/><path class="lineR" d="M156 12 H252 M164 8 H240 M164 16 H240"/>
<g transform="translate(130 12)"><g class="star"><rect x="-8" y="-8" width="16" height="16"/><rect x="-8" y="-8" width="16" height="16" transform="rotate(45)"/><circle r="2.6" fill="currentColor"/></g></g>
<circle cx="4" cy="12" r="1.8" fill="currentColor"/><circle cx="256" cy="12" r="1.8" fill="currentColor"/>
</svg></div>`;
