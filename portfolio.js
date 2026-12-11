(function(){
const T={
 fa:{dir:'rtl',h:'نمونه‌کارهای لندینگ پیج',p:'همه‌ی این نمونه‌ها را از صفر تا صد خودم طراحی و پیاده‌سازی کرده‌ام. هر کدام را که بخواهید، برای کسب‌وکار شما هم انجام می‌دهیم؛ به فارسی، انگلیسی و ترکی.',cta:'سفارش لندینگ پیج در واتس‌اپ',v:'مشاهده',by:'طراحی و اجرا: هیربد یعقوبی',f:['طراحی اختصاصی برای برند شما','سازگار با موبایل','دکمه‌ی مستقیم واتس‌اپ','فارسی · English · Türkçe'],
  t:{hair:'کلینیک کاشت مو',dental:'کلینیک دندان و لمینت','real-estate':'املاک و اقامت',residency:'مشاوره اقامت و ثبت شرکت',restaurant:'رستوران ایرانی',beauty:'سالن زیبایی',rhinoplasty:'جراحی بینی و زیبایی','turkish-school':'آموزشگاه زبان ترکی',cargo:'باربری ایران و ترکیه','vip-transfer':'ترانسفر فرودگاه VIP'}},
 en:{dir:'ltr',h:'Landing Page Portfolio',p:'I designed and built every one of these samples from start to finish. Want one for your business? We will build it for you, in Persian, English or Turkish.',cta:'Order your landing page on WhatsApp',v:'View',by:'Designed & built by Hirbod Yaghoubi',f:['Custom design for your brand','Mobile-first','Direct WhatsApp button','فارسی · English · Türkçe'],
  t:{hair:'Hair Transplant Clinic',dental:'Dental & Veneers Clinic','real-estate':'Real Estate & Residency',residency:'Residency & Company Setup',restaurant:'Persian Restaurant',beauty:'Beauty Salon',rhinoplasty:'Rhinoplasty & Aesthetics','turkish-school':'Turkish Language School',cargo:'Iran–Turkey Cargo','vip-transfer':'VIP Airport Transfer'}},
 tr:{dir:'ltr',h:'Landing Page Portfolyosu',p:'Bu örneklerin hepsini baştan sona kendim tasarladım ve geliştirdim. İşletmeniz için bir tane mi istiyorsunuz? Farsça, İngilizce veya Türkçe olarak sizin için hazırlıyoruz.',cta:'WhatsApp üzerinden sipariş verin',v:'İncele',by:'Tasarım ve geliştirme: Hirbod Yaghoubi',f:['Markanıza özel tasarım','Mobil öncelikli','Doğrudan WhatsApp butonu','فارسی · English · Türkçe'],
  t:{hair:'Saç Ekimi Kliniği',dental:'Diş ve Lamina Kliniği','real-estate':'Emlak ve Oturum',residency:'Oturum ve Şirket Kuruluşu',restaurant:'İran Restoranı',beauty:'Güzellik Salonu',rhinoplasty:'Burun Estetiği','turkish-school':'Türkçe Dil Okulu',cargo:'İran–Türkiye Kargo','vip-transfer':'VIP Havalimanı Transferi'}}
};
const WA='https://wa.me/905377402239';
const app=document.getElementById('app');
const slug=location.pathname.split('/').filter(Boolean)[0]||'';
if(P.find(x=>x.slug===slug)){
 const a=document.createElement('a');a.href='/';a.className='pf-back';a.textContent='← نمونه‌کارها / Portfolio';document.body.appendChild(a);
 document.querySelectorAll('a.wa, .end a.btn').forEach(x=>{x.href=WA;x.target='_blank';x.rel='noopener'});return;
}
let lang=(new URLSearchParams(location.search).get('lang'))||'fa';if(!T[lang])lang='fa';
function render(){
 const L=T[lang];document.documentElement.lang=lang;document.documentElement.dir=L.dir;document.title=L.h;
 app.innerHTML=`<div class="pf-bg" aria-hidden="true"><i></i><i></i><i></i></div><div class="gw pf"><div class="pf-top"><div class="pf-by">${L.by}</div><div class="pf-lang">${['fa','en','tr'].map(k=>`<button type="button" data-l="${k}" class="${k===lang?'on':''}">${k==='fa'?'فارسی':k==='en'?'English':'Türkçe'}</button>`).join('')}</div></div>
 <h1>${L.h}</h1><p>${L.p}</p><div class="pf-f">${L.f.map(x=>`<span>${x}</span>`).join('')}</div>
 <a class="pf-cta" href="${WA}" target="_blank" rel="noopener">${L.cta}<span class="num" dir="ltr">0537 740 22 39</span></a>
 <div class="gg">${P.map(p=>`<a class="pc" href="/${p.slug}"><img src="${px(p.hero,900)}" alt="${L.t[p.slug]}" loading="lazy"><div class="pi"><b>${L.t[p.slug]}</b><span>${L.v}</span></div></a>`).join('')}</div></div>`;
 app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{lang=b.dataset.l;render()});
}
render();
})();
