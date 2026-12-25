(()=>{
let seed=11,rand=()=> (seed=seed*16807%2147483647)/2147483647
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const face='M-213 -11L-21 -113Q0 -124 21 -113L213 -11Q234 0 213 11L21 113Q0 124 -21 113L-213 11Q-234 0 -213 -11Z'
const edge='M-223.5 0Q-223.5 6 -213 11L-21 113Q0 124 21 113L213 11Q223.5 6 223.5 0'
const gradient=(id,colors,vertical=false)=>`<linearGradient id="${id}" ${vertical?'x2="0" y2="1"':''}>${colors.split(' ').map((v,i,a)=>'<stop offset="'+i/(a.length-1)+'" stop-color="#'+v+'"/>').join('')}</linearGradient>`
let defs=`<defs>
${gradient('side','84faff 105aff 021d77 030d31 0844b9 3aaaff 051a60 010b2d 07206a 006ae9 8fffff')}
${gradient('surface','073592 167ffc 061b64 03123c 0840a6',true)}
${gradient('glass','009cff 195de5 0e3389 0b2667 071c50 0b3289 0055e8')}
${gradient('rim','ecffff 17beff 236aff d3ffff 0074ff 4cefff ffffff')}
<radialGradient id="glow"><stop stop-color="#5affff"/><stop offset=".35" stop-color="#007bff"/><stop offset="1" stop-color="#004cff" stop-opacity="0"/></radialGradient>
<pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#70eaff"/></pattern>
<filter id="haze" x="-60%" y="-100%" width="220%" height="300%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="soft"><feGaussianBlur stdDeviation="2"/></filter>
<filter id="white"><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter>
<clipPath id="clip"><rect x="-130" y="-49" width="260" height="88"/></clipPath>
</defs>`
function layer(y,top){
return `<g transform="translate(0 ${y})">
<path d="${face}" transform="translate(0 42)" fill="#006eff" stroke="#108aff" stroke-width="14" filter="url(#haze)"/>
<path d="${face}" transform="translate(0 39)" fill="#022673" stroke="#68ecff" stroke-width="3"/>
<path d="M-223.5 0V35Q-223.5 41 -213 46L-21 148Q0 159 21 148L213 46Q223.5 41 223.5 35V0Z" fill="url(#side)" stroke="#478fff"/>
${[4,29,34].map(d=>`<path d="${edge}" transform="translate(0 ${d})" fill="none" stroke="url(#rim)" opacity=".7"/>`).join('')}
${[-1,1].map(k=>`<g transform="scale(${k} 1) skewY(-28)">${many(24,i=>`<rect x="${36+i*4}" y="127" width="2.4" height="13" rx="1" fill="#010e2e" stroke="#144faa"/>`)}
${many(4,i=>`<rect x="${159+i*12}" y="130" width="7" height="5" rx="2" fill="#76ffff" filter="url(#soft)"/><rect x="${159+i*12}" y="130" width="7" height="4" rx="2" fill="#baffff"/>`)}</g>`).join('')}
<path d="${face}" fill="url(#${top?'glass':'surface'})" stroke="url(#rim)" stroke-width="2.5"/>
<path d="${face}" transform="scale(.955)" fill="url(#dots)" fill-opacity=".32" stroke="#7aeaff" opacity=".55"/>
${top?`<path d="${face}" transform="scale(.87)" fill="#092665" fill-opacity=".48" stroke="#518dff"/>
<g transform="matrix(.88 .467 -.88 .467 0 0)" clip-path="url(#clip)" filter="url(#white)"><image href="assets/mtr-logo.png" x="-150" y="-118" width="300" height="300"/></g>`:'<ellipse rx="220" ry="112" fill="url(#glow)"/>'}
<path d="${edge}" stroke="url(#rim)" fill="none" stroke-width="2"/>
<ellipse cy="118" rx="62" ry="8" fill="url(#glow)" style="mix-blend-mode:screen"/>
</g>`}
document.querySelector('#art').innerHTML=`<svg viewBox="-490 -350 980 700" width="100%" xmlns="http://www.w3.org/2000/svg">${defs}
<ellipse rx="435" ry="345" fill="url(#glow)" opacity=".38"/>
${many(280,()=>`<circle cx="${rand()*850-425}" cy="${rand()*540-270}" r="${rand()*1.6}" fill="#56cbff" opacity="${rand()*.8}"/>`)}
${[-1,1].map(k=>`<g transform="scale(${k} 1)">${many(34,i=>{
let y=i*13-208,x=235+rand()*129,d=i%3?1:-1,cy=y+(x-155)*.53*d;
return `<path d="M155 ${y}L${x} ${cy}h${35+i%4*23}l150 ${d*80}" fill="none" stroke="${i%4?'#1656b9':'#20bcff'}" stroke-width="${i%4?1:1.5}" opacity="${rand()*.58+.15}"/>${i%3?'':`<circle cx="${x}" cy="${cy}" r="14" fill="url(#glow)"/><circle cx="${x}" cy="${cy}" r="2.6" fill="#baffff"/>`}`})}</g>`).join('')}
<g class="float">${layer(80,false)}${layer(-15,false)}${layer(-110,true)}</g></svg>`
})()
