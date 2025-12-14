console.log ("loaded contact.js");
//alert("contact page script loaded")

document.getElementById('contact_form').addEventListener('submit', function(e) {
  e.preventDefault(); // stop actual submission

  // collect values
  const name = document.getElementById('name_input').value;
  const email = document.getElementById('email_input').value;
  const number = document.getElementById('number_input').value;
  const message = document.getElementById('message').value;

  // show confirmation
  alert(`Thanks ${name}! We'll contact you at ${email} soon.`);
  
  // or redirect to mail client:
  // window.location.href = `mailto:your@email.com?subject=Contact from ${name}&body=${message}`;
});



