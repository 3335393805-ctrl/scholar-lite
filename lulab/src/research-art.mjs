// Two paired cross-sections. The circular insets are schematic, not to scale.
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const ink='#303957',jade='#067f83',amber='#ce6543'
const dots=(points,r,fill)=>points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('')
function plate(id,label,focus,subject,inset){
 const [x,y]=focus
 return `<svg class="research-art" viewBox="0 0 540 224" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
 <defs>
  <clipPath id="${id}-detail"><circle cx="389" cy="112" r="98"/></clipPath>
  <pattern id="${id}-lines" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(27)">
   <path d="M0 0V5" stroke="${ink}" opacity=".25" stroke-width="1.2"/>
  </pattern>
 </defs>
 <g stroke-linecap="round" stroke-linejoin="round" fill="none">
  <path d="M${x} ${y-15}L388 14V210L${x} ${y+15}Z" fill="#f2f5f7"/>
  <path d="M${x} ${y-15}L388 14M${x} ${y+15}L388 210" stroke="#97a6b4" stroke-dasharray="3 5" stroke-width="1.25"/>
  ${subject}
  <circle cx="${x}" cy="${y}" r="16" stroke="white" stroke-width="4"/>
  <circle cx="${x}" cy="${y}" r="16" stroke="${ink}" stroke-width="1.7"/>
  <g clip-path="url(#${id}-detail)">
   <circle cx="389" cy="112" r="98" fill="#f1f9f8"/>
   ${inset}
  </g>
  <circle cx="389" cy="112" r="98" stroke="${ink}" stroke-width="1.7"/>
 </g>
 </svg>`
}

export function interfaceArt(){
 const molar='M142 43C123 39 112 25 91 31C67 37 65 63 75 85C85 106 86 108 89 132C92 160 103 202 117 201C130 200 121 138 142 135C162 132 158 201 172 201C187 201 196 155 197 134C198 106 211 97 217 73C225 38 200 20 176 32C163 38 153 45 142 43Z'
 const dentin='M85 82Q76 46 101 50C124 53 123 61 144 60C165 60 176 46 192 49Q210 52 201 82C194 101 187 113 186 135Q183 180 173 191C169 177 171 124 143 122C115 120 119 174 115 190Q99 157 99 124Q98 108 85 82Z'
 const crown=`
  <path d="${molar}" fill="#fffaf1" stroke="${ink}" stroke-width="2.2"/>
  <path d="${dentin}" fill="#f6dbac" stroke="#bb8d5a" stroke-width="1.4"/>
  <path d="${dentin}" fill="url(#tooth-lines)"/>
  <path d="M112 177Q116 129 102 97Q97 86 95 68Q112 85 123 81Q143 72 162 80Q175 84 192 66Q190 85 183 102Q173 135 173 176C170 128 161 110 143 110Q117 110 112 177Z" fill="#e99b81" stroke="#a44e3c" stroke-width="1.5"/>
  <path d="M117 90Q145 83 167 91M125 98Q143 93 158 99" stroke="#fff2d5" stroke-width="2"/>
  <path d="M66 64C58 32 83 12 113 22C148 36 142 36 171 23C200 10 232 30 225 65L217 64C222 37 200 20 176 32C163 38 153 45 142 43C123 39 112 25 91 31Q69 37 71 65Z" fill="#79d3c4" stroke="${jade}" stroke-width="1.9"/>
  <path d="M85 40Q78 47 79 58M207 44Q212 50 209 63" stroke="#ddbd90" stroke-width="2"/>
 `
 const layer=`
  <path d="M280 70Q324 46 379 62T498 59V139H280Z" fill="#c3ebe4"/>
  <path d="M280 70Q324 46 379 62T498 59" stroke="${jade}" stroke-width="1.8"/>
  <path d="M275 132Q314 140 348 132T408 134Q449 143 501 130V228H275Z" fill="#ffebce" stroke="#b08350" stroke-width="2"/>
  ${repeat(20,i=>`<path d="M${289+11*i} 146q-7 13 -2 29t-4 38" stroke="#dbac76" stroke-width="1.6"/>`)}
  <g stroke="${jade}" stroke-width="2.5">
   <path d="M283 97C306 128 311 70 337 82S359 126 379 103S402 74 426 95S455 84 492 84"/>
   <path d="M294 72C337 50 327 125 360 111S388 70 403 90S440 125 458 103S472 102 497 109"/>
   <path d="M296 131Q322 88 337 109T366 134M396 133Q418 88 440 118T478 128"/>
  </g>
  <g stroke="#495989" stroke-width="2.2">
   <path d="M288 116C331 140 314 67 349 75S386 125 411 111S447 65 463 97S480 117 495 113"/>
   <path d="M323 135Q327 86 348 95T379 131Q392 85 414 82T450 138"/>
  </g>
  ${dots([[337,82],[354,110],[379,103],[424,100],[458,103],[327,105],[402,89]],4.7,amber)}
  <path d="M322 135l5 -6 5 5M373 132l6 -6 5 5M444 138l6 -6 6 4" stroke="${amber}" stroke-width="4"/>
 `
 return plate('tooth','牙面黏附涂层与可逆交联网络示意图 · Adhesive coating on enamel and reversible crosslinks',[189,26],crown,layer)
}

export function membraneArt(){
 const sheet=(y,face,side)=>`<g transform="translate(0 ${y})" stroke="${ink}" stroke-width="1.6">
  <path d="M34 101L127 66L257 92L164 131Z" fill="${face}"/>
  <path d="M34 101V111L164 142V131Z" fill="${side}"/>
  <path d="M164 131V142L257 102V92Z" fill="#578a9e"/>
  <path d="M34 101V111L164 142V131Z" fill="url(#pore-lines)" stroke="none"/>
 </g>`
 const stack=`
  ${sheet(40,'#dbe1ed','#c0cadf')}
  ${sheet(20,'#b0d9d8','#84bebb')}
  ${sheet(0,'#99dcd0','#60b6b3')}
  ${repeat(5,j=>repeat(7,i=>`<ellipse cx="${63+16*i+15*j}" cy="${99+3.5*i-5.8*j}" rx="5" ry="2.4" fill="#205771" stroke="#d4f5ed" stroke-width=".9"/>`))}
  <path d="M90 48V85m-5-7 5 7 5-7M154 42V74m-5-7 5 7 5-7M206 57V76m-5-7 5 7 5-7" stroke="${jade}" stroke-width="2"/>
  ${dots([[90,32],[119,64],[154,26],[169,53],[206,42],[85,179],[130,196],[196,178]],5.2,jade)}
  ${dots([[120,43],[63,68],[183,28]],9,amber)}
  <path d="M85 141V165m-5-7 5 7 5-7M130 151V182m-5-7 5 7 5-7M196 144V165m-5-7 5 7 5-7" stroke="${jade}" stroke-width="2"/>
 `
 const pore=`
  ${[276,361,442].map((x,i)=>`<g transform="translate(${x} 0)" stroke="#326779" stroke-width="1.65">
   <rect y="85" width="${i===0?66:62}" height="57" rx="7" fill="#accfcf"/>
   <rect y="85" width="${i===0?66:62}" height="57" rx="7" fill="url(#pore-lines)"/>
   <rect y="85" width="${i===0?66:62}" height="14" rx="5" fill="#5eb3ac"/>
  </g>`).join('')}
  <path d="M352 50V163m-6-9 6 9 6-9M432 56V165m-6-9 6 9 6-9" stroke="${jade}" stroke-width="2" stroke-dasharray="4 4"/>
  <path d="M366 38Q391 96 411 38l-1 11m1-11-9 7" stroke="${amber}" stroke-width="2.3"/>
  ${dots([[352,45],[352,97],[352,133],[352,177],[432,62],[432,119],[432,180],[389,155],[382,192],[455,157],[322,154]],5.4,jade)}
  ${dots([[389,67],[321,68],[461,65]],13,amber)}
 `
 return plate('pore','组装膜与纳米孔道的选择性传输示意图 · Layered membrane and selective transport across nanopores',[203,96],stack,pore)
}
