// Schematic illustrations for the two research themes, not measured data.
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const view=(label,body)=>`<svg class="research-art" viewBox="0 0 600 260" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
const pigment=(id,light,mid,dark)=>`<radialGradient id="${id}" cx=".34" cy=".27" r=".78">
 <stop stop-color="#fff"/><stop offset=".22" stop-color="${light}"/><stop offset=".7" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/>
</radialGradient>`
const sphere=(x,y,r,id)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`
const fade=id=>`<linearGradient id="${id}"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".17" stop-color="#fff"/><stop offset=".83" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<mask id="${id}-mask"><rect width="600" height="260" fill="url(#${id})"/></mask>`

export function interfaceArt(){
 // A liquid contact lens over a compliant polymer surface.
 const warp=i=>`M0 ${137+1.3*i}C124 ${35+4.4*i} 161 ${187-0.4*i} 286 ${156+1.8*i}S466 ${85+3.2*i} 600 ${146+1.2*i}`
 return view('Wet adhesion · 湿态黏附示意图',`<defs>
  ${fade('wet')}${pigment('violet','#dacfff','#8467c7','#483485')}${pigment('aqua','#d7f9fc','#50b8bf','#146e88')}
  <linearGradient id="film" x2=".87" y2=".32"><stop stop-color="#b4e0ec"/><stop offset=".38" stop-color="#7052b6"/><stop offset=".64" stop-color="#53409f"/><stop offset="1" stop-color="#68c0c1"/></linearGradient>
  <radialGradient id="bead" cx=".38" cy=".29" r=".78">
   <stop stop-color="#fff" stop-opacity=".32"/><stop offset=".45" stop-color="#b8edf1" stop-opacity=".56"/>
   <stop offset=".74" stop-color="#76a7cd" stop-opacity=".9"/><stop offset=".91" stop-color="#544591"/><stop offset="1" stop-color="#b2dcf3"/>
  </radialGradient>
  <path id="cap" d="M202 150C211 84 244 34 304 34C364 34 397 88 403 150C388 182 229 186 202 150Z"/>
 </defs>
 <g mask="url(#wet-mask)">
  <path fill="url(#film)" opacity=".12" d="${warp(0)} L600 202Q506 256 340 225T0 217Z"/>
  <g fill="none" stroke="url(#film)" stroke-width="1.15">
  ${repeat(39,i=>`<path opacity="${(.34+.45*(1-i/39)).toFixed(2)}" d="${warp(i)}"/>`)}
  </g>
  <g stroke="#907cc4" stroke-width="1.3" fill="none" opacity=".64">
   <path d="M40 176Q157 120 238 185T462 185T580 179M0 164Q135 243 226 185T467 200T600 146"/>
   ${repeat(16,i=>`<path d="M${40+i*34} 182q-21 -35 0 -50t5 42t8 42"/>`)}
  </g>
  ${repeat(20,i=>sphere(25+i*29,Math.round(184+Math.sin(i*1.31)*20),3+i%4,i%3?'violet':'aqua'))}
 </g>
 <ellipse cx="304" cy="164" rx="111" ry="17" fill="#3b2481" opacity=".19"/>
 <use href="#cap" fill="url(#bead)" stroke="#8ca7d3" stroke-width="1.2"/>
 <path d="M222 117Q235 49 296 44Q253 56 222 117" fill="white" opacity=".93"/>
 <path d="M352 60Q387 86 390 143Q361 161 322 162Q381 143 352 60" fill="#efffff" opacity=".55"/>
 <ellipse cx="266" cy="75" rx="25" ry="9" transform="rotate(-38 266 75)" fill="white" opacity=".87"/>
 <ellipse cx="303" cy="152" rx="99" ry="21" fill="#c6ceff" opacity=".34" stroke="white"/>
 <path d="M207 150C239 169 353 180 399 149" fill="none" stroke="white" stroke-width="2.5"/>
 ${sphere(148,112,20,'aqua')}${sphere(448,117,13,'violet')}${sphere(469,90,5,'aqua')}${sphere(175,78,6,'violet')}`)
}
export function membraneArt(){
 const contour=i=>`M0 ${132+i}C146 ${202+i} 359 ${31+i} 600 ${116+i}`
 return view('Selective transport · 选择性膜传输示意图',`<defs>
  ${fade('pore')}${pigment('ion','#cafaf2','#39a9a9','#156579')}${pigment('solute','#e7ddff','#896ac2','#442c7c')}
  <linearGradient id="layer" x2="0" y2="1"><stop stop-color="#b1e5e0"/><stop offset=".5" stop-color="#4cadb7"/><stop offset="1" stop-color="#414387"/></linearGradient>
  <linearGradient id="tube" x2="1" y2="0"><stop stop-color="#3e468b"/><stop offset=".36" stop-color="#bbe9e3"/><stop offset=".68" stop-color="#f2ffff"/><stop offset="1" stop-color="#248e9e"/></linearGradient>
 </defs>
 <g mask="url(#pore-mask)">
  <path d="${contour(0)}v64C359 95 146 266 0 196Z" fill="url(#layer)" opacity=".88"/>
  <g fill="none" stroke="white" stroke-width=".8" opacity=".55">
   ${repeat(12,i=>`<path d="${contour(i*5+5)}"/>`)}
  </g>
  ${repeat(14,i=>{
    const t=(i+.6)/14,u=1-t
    const x=Math.round(438*t*u*u+1077*t*t*u+600*t*t*t)
    const y=Math.round(132*u**3+606*t*u*u+93*t*t*u+116*t**3)
    return `<g transform="translate(${x} ${y})"><path fill="url(#tube)" d="M-12 0v64q12 9 24 0V0Z"/>
     <ellipse rx="12" ry="5" fill="#324176" stroke="#bcf2f1" stroke-width="2"/><ellipse cy="64" rx="11" ry="4" fill="#2e597f" opacity=".68"/>
     ${i%3===1?`<path d="M0 -35V105" stroke="#169695" stroke-width="1.8" stroke-dasharray="3 5"/>${sphere(0,28,7,'ion')}${sphere(0,97,8,'ion')}${sphere(0,-28,8,'ion')}`:''}</g>`
   })}
 </g>
 ${sphere(158,82,20,'solute')}${sphere(323,47,19,'solute')}${sphere(424,44,15,'solute')}
 ${sphere(252,54,8,'ion')}${sphere(201,41,5,'ion')}${sphere(91,79,8,'ion')}${sphere(511,65,7,'ion')}${sphere(281,206,5,'ion')}`)
}
