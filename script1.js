function validate(){
    document.getElementById('fnameerror').innerHTML=""
    document.getElementById('lnameerror').innerHTML=""
    document.getElementById('emailerror').innerHTML=""
    document.getElementById('passerror').innerHTML=""
    document.getElementById('gendererror').innerHTML=""
    document.getElementById('skillerror').innerHTML=""
    document.getElementById('cityerror').innerHTML=""
    let fname=document.getElementById('fname').value
    let lname=document.getElementById('lname').value
    let email=document.getElementById('email').value
    let pass=document.getElementById('pass').value
    let gen=document.querySelector('input[name="gen"]:checked');
    let skills=document.querySelectorAll('input[name="skill"]:checked')
    let city=document.getElementById('city').value;

    if(fname==""){
        document.getElementById('fnameerror').innerHTML="First name is Required"
        return false;
    }

     if(lname==""){
        document.getElementById('lnameerror').innerHTML="Last name is Required"
        return false;
    }
     if(email==""){
        document.getElementById('emailerror').innerHTML="Email is Required"
        return false;
    }
     if(pass==""){
        document.getElementById('passerror').innerHTML="Password is Required"
        return false;
    }
     if(!gen){
        document.getElementById('gendererror').innerHTML="Gender is Required"
        return false;
    }
     if(skills.length==0){
        document.getElementById('skillerror').innerHTML="Skill is Required"
        return false;
    }
    if(city==""){
        document.getElementById('cityerror').innerHTML="City is Required"
        return false;
    }
    return true;
}