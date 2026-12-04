const consent=document.querySelector('.consent'),saved=localStorage.getItem('mimi_consent');
function loadGA(){if(document.getElementById('ga-js'))return;const s=document.createElement('script');s.id='ga-js';s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-SRWT531DHS';document.head.append(s);gtag('js',new Date());gtag('config','G-SRWT531DHS',{allow_google_signals:false,allow_ad_personalization_signals:false});}
function apply(value){gtag('consent','update',{analytics_storage:value});if(value==='granted')loadGA();}
if(saved==='granted'||saved==='denied')apply(saved);else if(consent)consent.hidden=false;
consent?.querySelectorAll('[data-consent]').forEach(button=>button.addEventListener('click',()=>{const value=button.dataset.consent;localStorage.setItem('mimi_consent',value);apply(value);consent.hidden=true;}));
