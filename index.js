 const userdetails=`[
{
"Name":"Shakkina",
"emailID":"preethna@gmail.com",
"password":"$One#"
},

{
"Name":"Sarah",
"emailID":"sarah@gmail.com",
"password":"$Two#"
},

{
"Name":"Sandra",
"emailID":"sandra@gmail.com",
"password":"$Three#"
}
]`;

const userDet=JSON.parse(userdetails);
let rand;
let tempPWD;
 document.addEventListener("DOMContentLoaded", function () {
    

document.querySelector('.img_btn').addEventListener('click', SigninAndSignup);


const signinForm=document.getElementById("frmSignin")
signinForm.addEventListener("submit",function(event){
event.preventDefault();

const signinData=new FormData(signinForm);

const uname=signinData.get("email");
const pwd=signinData.get("password");
if(uname==="" ||pwd===""){
    alert("Enter your credentials to login");
    return;
}
sendData(signinData);
});

const signupForm=document.getElementById("frmSignup");
signupForm.addEventListener("submit",function(event){
    event.preventDefault();
    // alert("submitting");
    const signupData=new FormData(signupForm);
    if(signupData.get("regUserPwd")==signupData.get("regUserCnfPwd"))
    {
    sendNewUserData(signupData)
    }
    else{
        //alert("Password did not match");
        document.getElementById("vdSummary").innerHTML="Password did not match"
        document.getElementById("regUserCnfPwd").value="";
    }
});

const digitGrps=document.getElementById('digit-group');
const inputs=digitGrps.querySelectorAll("input");
inputs.forEach(function(inputElement) {
	//inputElement.maxlength = 1;
	inputElement.addEventListener('keyup', function(e) {
       
		var parent = this.parentElement;
		 var par=Array.from(parent);
		if(e.keyCode === 8 || e.keyCode === 37) {
			// var prev = parent.find('input#' + this.data('previous'));
            var prev=par.find(child => child.name==this.getAttribute('data-previous'))
			
			if(prev!='undefined') {
				prev.select;
			}
		} else if((e.keyCode >= 48 && e.keyCode <= 57) 
                    || (e.keyCode >= 65 && e.keyCode <= 90) 
                    || (e.keyCode >= 96 && e.keyCode <= 105) 
                    || e.keyCode === 39) {
                       
                        
			var next = par.find(child => child.name==this.getAttribute('data-next'));
			
			if(next!='undefined') {
				next.select;
			} else {
				if(parent.getAttribute('data-autosubmit')) {
					parent.submit();
				}
			}
		}
	});
});

document.getElementById('btnResetPwd').addEventListener('click',function(){
    let toEmail=document.getElementById("OTPEmail").value;
    //check whether the user is existed or not
    var userExisted=false;
    userDet.forEach(user => {
           
            if(user.emailID==toEmail.trim()){
                
                userExisted=true;
            }
            
        });
if(userExisted){
    document.getElementById('validationText').style.display='none';
sendEmail(toEmail);


userDet.forEach(user => {
            
            if(user.emailID==toEmail.trim()){
                
                user.password=tempPWD;
                
            }
            
        });
       
document.getElementById('btnClosePopup').click();}
else{
    document.getElementById('validationText').style.display='block';
}
});
    });

    function SigninAndSignup(){
         
    
            document.querySelector('.cont').classList.toggle('s--signup');

        const signinForm=document.getElementById("frmSignin")
            signinForm.reset();
        const signupForm=document.getElementById("frmSignup")
            signupForm.reset();
    }
    async function sendData(signinData){
        try {
      
        
        let loginSuccess=false;        
        userDet.forEach(user => {
            
            if(user.emailID==signinData.get("email") && user.password == signinData.get("password")){
                
                loginSuccess=true;
            }
            
        });
        if(!loginSuccess)
        {
            
            alert("Please enter the valid data");
            // Reset the form if needed
            const signinForm=document.getElementById("frmSignin")
            signinForm.reset();
        }
        else{
            window.location.href='desicart.html';
        }

    } catch (error) {
        console.error("Error:", error);
        alert("An error occurred during submission.");
    }
    }

    function sendNewUserData(signupData){

        let uname=signupData.get("regUserName");
        let email=signupData.get("regUserEmail")
        let pwd=signupData.get("regUserPwd");        

        userDet.push({
            "Name":uname,
            "emailID":email,
            "password":pwd});
            

            document.getElementById("frmOTP").style.display='block';
            document.getElementById("frmSignup").style.display='none';
            document.querySelector('.img_btn').removeEventListener('click', SigninAndSignup);
            let toEmail=document.getElementById("regUserEmail").value;
            sendEmail(toEmail);
    }
   
 async function sendEmail(toEmail) {
    rand=Math.floor(Math.random() * 1000000);
    tempPWD=rand;
    const dt=new Date();
     dt.setMinutes(dt.getMinutes() + 15);
    let d = dt.toLocaleDateString('en-us',{month:'short',day:'2-digit',year:'numeric'});
    //const todayname=dt.toLocaleDateString('en-us',{weekday:'short'});
    const timeNow=dt.toLocaleTimeString('en-us',{hour: 'numeric',minute:'2-digit',hour12:true}).toLocaleLowerCase();
    const dispDtTime=d+" " +timeNow;
    
    // alert(toEmail.trim());
    //console.log("passcode:",rand);
            emailjs.send("service_x3nhek5","template_et075pg",{
passcode: rand,
time: dispDtTime,
email: toEmail.trim(),
});

    await delay(900000);
    rand="";
    // alert("rand"+rand);
     
}
// </script>
function CheckOTP(){

    const otpForm=document.getElementById("digit-group");
    const inputs=otpForm.querySelectorAll("input");
    var otp='';
    inputs.forEach(function(inputElement) {
        otp=otp + inputElement.value;
        
    });
    // alert(otp +" "+ rand);
    if (otp==rand){
        document.getElementById("frmOTP").style.display='none';
        document.getElementById("frmSignup").style.display='block';
        document.querySelector('.img_btn').addEventListener('click', SigninAndSignup);
        document.querySelector('.cont').classList.toggle('s--signup');
    }
    else
    {
        alert('OTP did not match. Click resend to get another OTP to your email id.')
        //const signinForm=document.getElementById("frmSignin")
            otpForm.reset();
        document.getElementById("resend").removeAttribute('disabled');

    }
   
}

function delay(ms)
{
    return new Promise(resolve=> setTimeout(resolve,ms));
}