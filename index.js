document.getElementById("form-validate").addEventListener('submit', function(event){
  event.preventDefault();

  let userName = document.getElementById("userName").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let confirmpassword = document.getElementById("confirmpassword").value.trim();

  let userNameError = document.getElementById("userName-error");
  let emailError = document.getElementById("email-error");
  let passError = document.getElementById("password-error");
  let cpassError = document.getElementById("cpassword-error");

  let isvalid =true; 

   
  let uNamepattern = /^[A-Za-z ]{3,}$/;
  let emailpattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

  // Validate username
  if(userName === ""){
    userNameError.innerText = "*Name is required";
    isvalid = false

  } else if(!uNamepattern.test(userName)){
    userNameError.innerText = "*Enter a valid name";
    isvalid = false

  } else {
    userNameError.innerText = "";
    isvalid = true
  }

  // Validate email
  if(email === ""){
    emailError.innerText = "*Email is required";
    isvalid = false

  } else if(!emailpattern.test(email)){
    emailError.innerText = "*Enter a valid email";
    isvalid = false

  } else {
    emailError.innerText = "";
    isvalid = true
  }

  // Validate password
  if(password === ""){
    passError.innerText = "*Password is required";
    isvalid = false

  } else if(password.length < 3 || password.length > 10){
    passError.innerText = "Password must be 3–10 characters";
    isvalid = false

  } else {
    passError.innerText = "";
    isvalid = true
  }

  // Confirm password
  if(confirmpassword === ""){
    cpassError.innerText = "*Confirm password is required";
    isvalid = false

  } else if(confirmpassword !== password){
    cpassError.innerText = "*Passwords do not match";
    isvalid = false

  } else {
    cpassError.innerText = "";
    isvalid = true
  }

  if(isvalid){
   alert(`Hi ${userName},Welcome to Our webpage` )
   console.log(userName,email,password);
  }
  
    userName.value='';
  

 
});
