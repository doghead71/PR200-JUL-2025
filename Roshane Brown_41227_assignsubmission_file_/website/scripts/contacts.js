function validateForm(){
    //Get form elements
    const name =document.getElementById("name").value;
    const email =document.getElementById("email").value;
    const message =document.getElementById("message").value;

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);


    if (name ==="" ) {
        alert("Please enter a name.");
        return false;
    }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return false;
  }

  if (message === "") {
    alert("Please enter your message.");
    return false;
  }
  return true;
}
