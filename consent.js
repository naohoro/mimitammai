const consent=document.querySelector('.consent'),saved=localStorage.getItem('mimi_consent');
if(saved==='granted'||saved==='denied')gtag('consent','update',{analytics_storage:saved});else consent.hidden=false;
consent?.querySelectorAll('[data-consent]').forEach(button=>button.addEventListener('click',()=>{const value=button.dataset.consent;localStorage.setItem('mimi_consent',value);gtag('consent','update',{analytics_storage:value});consent.hidden=true;}));
