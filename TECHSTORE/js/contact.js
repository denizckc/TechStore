export function initContactForm() {
  const form=document.querySelector('#contact-form'); if(!form)return;
  const message=form.querySelector('#contact-message'); const counter=document.querySelector('#message-count'); const feedback=document.querySelector('#contact-feedback');
  message.addEventListener('input',()=>counter.textContent=String(message.value.length));
  form.addEventListener('submit',event=>{event.preventDefault();feedback.className='form-feedback';
    if(!form.reportValidity()){feedback.textContent='Please complete each field with valid information.';feedback.classList.add('error');return;}
    if(message.value.trim().length<10){feedback.textContent='Please enter at least 10 characters in your message.';feedback.classList.add('error');message.focus();return;}
    feedback.textContent='Demo submission complete. Your message was not sent to a server.';feedback.classList.add('success');form.reset();counter.textContent='0';
  });
}
export function initNewsletter() { const form=document.querySelector('#newsletter-form'); if(!form)return; form.addEventListener('submit',event=>{event.preventDefault();const email=form.querySelector('input');const feedback=document.querySelector('#newsletter-feedback');if(!email.reportValidity()){feedback.textContent='Please enter a valid email address.';return;}feedback.textContent='Thanks! Demo signup confirmed on this device; no email was sent.';form.reset();}); }
