
// Simple JS for mobile nav toggle and contact form basic validation
document.addEventListener('DOMContentLoaded', function(){
  var btn = document.getElementById('mobile-toggle');
  var nav = document.getElementById('main-nav');
  if(btn){
    btn.addEventListener('click', function(){
      if(nav.style.display === 'block') nav.style.display = '';
      else nav.style.display = 'block';
    });
  }
  var form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      var name = form.querySelector('[name=name]').value.trim();
      var email = form.querySelector('[name=email]').value.trim();
      if(!name || !email){
        e.preventDefault();
        alert('Please fill name and email before submitting.');
      }
    });
  }
});
