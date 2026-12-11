(()=>{'use strict';
const id='G-ES4BWMHQF6',key='danfix_analytics_v1',ttl=180*86400000;
let loaded=false,choice=null;
try{const x=JSON.parse(localStorage.getItem(key));if(x&&Date.now()-x.time<ttl)choice=x.value;}catch(e){}
const lang=document.documentElement.lang.split('-')[0];
const texts={
nb:['Valgfri besøksstatistikk','Vi bruker Google Analytics til besøksstatistikk bare med ditt samtykke. Avslag påvirker ikke tjenesten.','Godta statistikk','Avslå','Personvern','Statistikkvalg'],
en:['Optional analytics','Google Analytics measures visits only with your consent. Refusal does not affect the service.','Accept analytics','Decline','Privacy','Analytics preferences'],
pl:['Opcjonalne statystyki','Google Analytics mierzy odwiedziny tylko za Twoją zgodą. Odmowa nie wpływa na usługę.','Akceptuję statystyki','Odrzuć','Prywatność','Ustawienia statystyk'],
uk:['Необов’язкова аналітика','Google Analytics працює лише за вашою згодою.','Прийняти','Відхилити','Конфіденційність','Налаштування аналітики'],
lt:['Pasirenkama statistika','Google Analytics naudojama tik su jūsų sutikimu.','Sutinku','Atmesti','Privatumas','Statistikos nustatymai'],
ro:['Statistici opționale','Google Analytics este utilizat numai cu acordul dvs.','Accept','Refuz','Confidențialitate','Setări statistici']};
const t=texts[lang]||texts.nb;
function start(){if(loaded)return;loaded=true;window['ga-disable-'+id]=false;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('js',new Date());let ref='';try{ref=new URL(document.referrer).origin}catch(e){}
gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000,cookie_update:false,page_location:location.origin+location.pathname,page_referrer:ref});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(s)}
function clear(){window['ga-disable-'+id]=true;for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();if(/^_ga(?:_|$)/.test(n)){for(const d of ['', ';domain='+location.hostname,';domain=.danfix.no'])document.cookie=n+'=;Max-Age=0;path=/'+d+';Secure;SameSite=Lax'}}}
function set(v){try{localStorage.setItem(key,JSON.stringify({value:v,time:Date.now()}))}catch(e){}choice=v;panel.hidden=true;if(v==='yes')start();else{clear();if(loaded)location.reload()}}
const css=document.createElement('style');css.textContent='.df-consent{position:fixed;bottom:12px;left:12px;right:12px;max-width:540px;z-index:9999;background:#0e1d2d;color:#fff;border:1px solid #55798f;border-radius:12px;padding:16px;box-shadow:0 8px 32px #0006;font:15px/1.5 system-ui}.df-consent[hidden]{display:none}.df-consent button,.df-pref{font:inherit;background:#183449;color:#fff;border:1px solid #7494a8;border-radius:7px;padding:9px 13px;cursor:pointer}.df-consent a{color:#8ae8ee}.df-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}.df-pref{display:block;margin:12px auto;font-size:13px}';document.head.append(css);
const panel=document.createElement('section');panel.className='df-consent';panel.setAttribute('aria-label',t[0]);const h=document.createElement('strong');h.textContent=t[0];const p=document.createElement('p');p.textContent=t[1]+' ';const a=document.createElement('a');a.href='/personvern.html';a.textContent=t[4];p.append(a);const actions=document.createElement('div');actions.className='df-actions';for(const [v,label] of [['yes',t[2]],['no',t[3]]]){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>set(v);actions.append(b)}panel.append(h,p,actions);panel.hidden=choice==='yes'||choice==='no';document.body.append(panel);const pref=document.createElement('button');pref.type='button';pref.className='df-pref';pref.textContent=t[5];pref.onclick=()=>{panel.hidden=false;actions.firstChild.focus()};(document.querySelector('footer')||document.body).append(pref);if(choice==='yes')start();else clear();
})();