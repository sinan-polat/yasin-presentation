// Ottekantede stjerner og et spidsbuet felt til suraens titel.
const repeat = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
const flower = `<g fill="none" stroke="currentColor">
${repeat(8,i=>`<path transform="rotate(${i*45})" d="M0 -39 L9 -22 L0 -10 L-9 -22 Z M0 -39 L15 -36 L16 -16 L36 -15 L39 0"/>`)}
<circle r="7" fill="currentColor"/></g>`;
export const arch = `<svg class="mihrab" viewBox="0 0 480 530" aria-hidden="true" fill="none" stroke="currentColor">
<defs>
<pattern id="tile" width="80" height="80" patternUnits="userSpaceOnUse"><g transform="translate(40 40)">${flower}</g></pattern>
<path id="arch" d="M48 492 V243 Q48 144 162 95 Q226 66 240 34 Q254 66 318 95 Q432 144 432 243 V492 Z"/>
</defs>
<path fill="url(#tile)" opacity=".34" stroke="none" fill-rule="evenodd" d="M24 18 H456 V512 H24 Z M48 492 V243 Q48 144 162 95 Q226 66 240 34 Q254 66 318 95 Q432 144 432 243 V492 Z"/>
<rect x="17" y="12" width="446" height="506" rx="3"/><rect x="23" y="18" width="434" height="494" opacity=".7"/>
<use href="#arch" stroke-width="2"/><use href="#arch" transform="translate(10 17) scale(.958 .95)"/>
<g transform="translate(240 118) scale(.79)">${flower}</g>
<path d="M117 421H217L229 414L240 421L251 414L263 421H363 M117 425H217L229 432L240 425L251 432L263 425H363"/>
${[48,432].map(x=>`<g transform="translate(${x} 490) scale(.49)" fill="#093d35"><circle r="42"/>${flower}</g>`).join('')}
</svg>`;
