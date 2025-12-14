console.log("loaded contact.js");
//alert("Contact page script loaded")

function validateForm(){
  //Get form elements
  const email=document.getElementById("email_input").value;
  const name=document.getElementById("name_input").value;
  const phonenumber=document.getElementById("phonenumber_input").value;

  console.log("Email", email);
  console.log("Name", name);
  console.log("Phonenumber", phonenumber);

  //simple validation
  //if (email===""|| phonenumber===""|| name===""){
    //alert("Please fill in all feilds");
    //return false;
  //}

  //simple validation
    if (email==="") {
        alert("Please fill in all fields.");
        return false;
    }

    //simple validation
    if (phonenumber==="") {
        alert("Please fill in all fields.");
        return false;
    }

    //simple validation
    if (name==="") {
        alert("Please fill in all fields.");
        return false;
    }

    //simple validation
    if (phonenumber > 16); {
        alert("up to 7 characters")
    }

    //simple validation
    if (phonenumber < 7); {
        alert(" up to 7 characters")
    }
    return false;
  
  
}