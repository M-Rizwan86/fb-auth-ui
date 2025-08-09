let users = JSON.parse(localStorage.getItem('user')) || [];
let fullname = document.getElementById('name');
let email = document.getElementById('email');
let password = document.getElementById('password');

class Person {
    constructor(id,fullname, email, password) {
        this.id = id;
        this.fullname = fullname;
        this.email = email;
        this.password = password;
        this.friends = [];
        this.posts = [];
    }
}

function RegisterUser(event) {
    event.preventDefault();

    let foundUser = users.find(user => user.email === email.value);

    if (foundUser) {
        alert('User is already registered\nPlease login');
    } else {
        let id = users.length + 1; 
        let user = new Person(id,fullname.value, email.value, password.value);
        users.push(user);
        localStorage.setItem('user', JSON.stringify(users));
        alert('You are registered!\nPlease login');
        window.location.assign('./login.html');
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
