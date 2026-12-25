const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], pair=(a,e)=>`<span data-ar>${a}</span><span data-en>${e}</span>`
const root=document.documentElement
$('#nav').innerHTML=[['top','الرئيسية','Home'],['services','خدماتنا','Services'],['about','من نحن','About'],['process','آلية العمل','Process'],['industries','القطاعات','Industries']].map(([id,a,e])=>`<a href="#${id}">${pair(a,e)}</a>`).join('')
function active(){
let links=all('nav a')
let current=links.filter(a=>$(a.hash).getBoundingClientRect().top<=170).pop()||links[0]
links.forEach(a=>a.classList.toggle('active',a===current))
}
active();addEventListener('scroll',active,{passive:true})
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
onkeydown=e=>{if(e.key==='Escape')menu(false)}
$('.stats').innerHTML=[
['99.9%','ضمان التشغيل','Uptime SLA','M12 2L3 6v6q0 6 9 10 9-4 9-10V6Z M8 12l3 3 5-6'],
['24/7','الدعم الفني','Technical support','M3 14v-3a9 9 0 0 1 18 0v6q0 5-9 5M3 11h4v7H5q-2 0-2-2ZM21 11h-4v7h3'],
['6+','خدمات أساسية','Core services','M12 2L1 8l11 6 11-6Z M2 13l10 5 10-5M2 17l10 5 10-5'],
['10+','قطاعات نخدمها','Industries served','M3 22V7h7v15M10 22V2h10v20M1 22h22M6 11h1m-1 4h1m7-8h2m-2 4h2m-2 4h2']
].map(([v,a,e,p])=>`<div><svg viewBox="0 0 24 24"><path d="${p}"/></svg><div><b dir="ltr">${v}</b>${pair(a,e)}</div></div>`).join('')
const form=$('form')
form.innerHTML=[['name','الاسم الكامل','Full name','text'],['company','الشركة','Company','text'],['email','البريد الإلكتروني','Email','email'],['phone','الهاتف','Phone','tel']].map(([n,a,e,t])=>`<label>${pair(a,e)}<input type="${t}" name="${n}" ${n=='name'||n=='email'?'required':''}></label>`).join('')+`<label class="wide">${pair('الخدمة المطلوبة','Service')}<select name="service"></select></label><label class="wide">${pair('تفاصيل المشروع','Project details')}<textarea rows="4" required name="details"></textarea></label><button class="btn wide">${pair('فتح مسودة في تطبيق البريد','Open draft in email app')}</button>`
function setLang(ar){
root.lang=ar?'ar':'en';root.dir=ar?'rtl':'ltr'
const idx=$('select').selectedIndex
$('select').replaceChildren(...[ar?'استشارة عامة':'General consultation',...all('.service h3[data-'+root.lang+']').map(h=>h.textContent)].map(v=>new Option(v,v)))
$('select').selectedIndex=Math.max(0,idx)
document.title=ar?'مجان للثورة التقنية | MTR':'MTR | Majan for Technical Revolution'
}
setLang(location.search!='?en')
$('#lang').onclick=()=>setLang(root.lang!='ar')
all('.service').forEach((el,i)=>{
let a=document.createElement('a')
a.href='#contact';a.innerHTML=pair('اطلب عرض سعر','Request a quote')
a.onclick=()=>$('select').selectedIndex=i+1;el.append(a)
})
form.onsubmit=e=>{
e.preventDefault()
let f=new FormData(form)
location.href='mailto:info@mtr.digital?subject='+encodeURIComponent('MTR | '+f.get('service'))+'&body='+encodeURIComponent(['name','company','email','phone','details'].map(k=>f.get(k)).filter(Boolean).join('\n'))
}
