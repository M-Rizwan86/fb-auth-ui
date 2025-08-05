
let users = JSON.parse(localStorage.getItem('user')) || [];
let fullname = document.getElementById('email')
let password = document.getElementById('password')
function loginUser(event) {
    event.preventDefault()
    console.log(users)
    let foundUser = users.find(user => user.email == email.value && user.password == password.value)
    if (foundUser) {
        
        localStorage.setItem('loggedUser', JSON.stringify(foundUser))
        window.location.assign('./index.html')
    } else {
        alert('Invalid credential')
    }

}
function checkUser() {
    let loggedUser = JSON.parse(localStorage.getItem('loggedUser'));
       if (loggedUser) {
        window.location.assign('./index.html');
    }
    
     document.getElementById('idname').innerText = loggedUser.fullname;
     document.getElementById('idname2').innerText = loggedUser.fullname;
     document.getElementById('sidebarUserName').innerText = loggedUser.fullname;

 
} 
checkUser();
