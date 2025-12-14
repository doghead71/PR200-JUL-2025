console.log("loaded contact.js");
function validateForm() {
    const fname = document.getElementById("fname_input").value;
    const lname = document.getElementById("lname_input").value;
    const address = document.getElementById("address_input").value;
    const fnumber = document.getElementById("pnumber_input").value;
    const email = document.getElementById("email_input").value;
    const password = document.getElementById("password_input").value;
    const personal= document.getElementById("personal_input").checked;
    const business = document.getElementById("business_input").checked;
    

    console.log("First Name:",fname);
    console.log("Last name:", lname);
    console.log("Address:",address);
    console.log("Phone Number:",fnumber);
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Personal:", personal);
    console.log("Business:", business);
    

    

    if(fname ==="" || lname ==="" || address ==="" || fnumber ===""){
        alert("Please fill in all the info");
        return false;
    }
    if(email ==="") {
        alert("Please fill in the email field.");
        return false;
    }
    if(password ==="") {
        alert("Please fill in the password field.");
        return false;
    } 
    
    if(password.length <7 || password.length>15){ 
        alert("Enter 7 to 15 characters for passwords");
        return false;
    }

    if(fnumber.length<7){
        alert("Phone number cannot be less than 7 digits");
        return false;
    }

    if(personal==true && business==true){
        alert("Both boxes cannot be checked");
        return false;
     }

     if(personal==false && business==false){
        alert("Please check one of the check box" );
        return false;
     }
     return true;    
}

function policy_popup(){
    const privacy_policy = document.getElementById("privacy").checked;
    console.log("privacy policy", privacy_policy);
 
    if(Event.checked === privacy_policy){
        alert("All Data Collected are kept private and only used by Eagle")
    } 
  
}

function cancellation_popup(){
  
    const cancellation_policy = document.getElementById("cancellation").checked;   
    console.log("privacy policy", cancellation_policy);

    if(Event.checked === cancellation_policy){
        alert("Cancellation takes 2 days, all outstanding balances must be cleared on cancellation")
    }
}

function terms_condition_popup(){
    const terms_condition = document.getElementById("terms").checked;   
    console.log("terms and condition", terms_condition);

    if(Event.checked === terms_condition){
        alert("terms and condition doc")
    }

}

function validateFeedback() {
    const name = document.getElementById("name_input").value;
    const comment = document.getElementById("comment_input");
    const picture = document.getElementById("photo_input");
    const photoValue = picture.value;
    
    

    console.log("Name:",name);
    console.log("comment:",comment);
    console.log("photo:",picture);

    

    if(name ===""){
        alert("Please fill in your full name");
        return false;
    }
    if(comment.value === "") {
        alert("Please enter your comment");
        return false;
    }
    if(photoValue === "") {
        alert("Please enter your photo");
        return false;
    }


     return true;    
}