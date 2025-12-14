// script.js - accessibility & small behaviors
 document.addEventListener("DOMContentLoaded", () => {
    // FAQ toggle
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(q => {
     q.addEventListener('click', () => {   
      const ans = q.nextElementSibling; 
       ans.classList.toggle('show');
       // close others
       faqQuestions.forEach(other => {
        if(other !== q){
           const otherAns = other.nextElementSibling; 
           otherAns.classList.remove('show');
         }
     });
   });
 });


// Basic contact form handling (no backend) - prevent reload and show confirmation
const contactForm = document.querySelector('#contact-form');
if(contactForm){
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // simple validation
        const name =
        contactForm.querySelector('[name=name]').value.trim();
        const email =
        contactForm.querySelector('[name=email]').value.trim();
        if(!name || !email){
            alert('Please fill name and email.');
            return;
            }
           // pretend submission 
          alert('Thanks ' + name + '! Your message was received. We will contact you shortly.');
          contactForm.reset();
         });
        }
     });