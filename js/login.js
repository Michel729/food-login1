const pass_field = document.querySelector('.pass-key');
const showBtn = document.querySelector('.show');
const eyeIcon = showBtn.querySelector('i'); 

showBtn.addEventListener('click', function() {
    if (pass_field.type === "password") { 
        pass_field.type = "text";
        eyeIcon.classList.remove('fa-eye-slash');
        eyeIcon.classList.add('fa-eye');
    } else {
        pass_field.type = "password";
        eyeIcon.classList.remove('fa-eye');
        eyeIcon.classList.add('fa-eye-slash');
    }
});

pass_field.addEventListener('input', function() {
    if (this.value.length > 0) {
        showBtn.style.opacity = '1';
        showBtn.style.pointerEvents = 'auto'; 
    } else {
        showBtn.style.opacity = '0';
        showBtn.style.pointerEvents = 'none'; 
        if (this.type === 'text') {
            this.type = 'password';
            eyeIcon.classList.remove('fa-eye');
            eyeIcon.classList.add('fa-eye-slash');
        }
    }
});


document.querySelector('.signup a').addEventListener('click', function(e) {
    e.preventDefault(); 
    
   
    const target = "add_user.html"; 
    
  
    window.location.href = target;
});