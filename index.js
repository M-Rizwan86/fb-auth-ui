let loggedUser = JSON.parse(localStorage.getItem('loggedUser'));
let users = JSON.parse(localStorage.getItem('user')) || [];
function checkUser() {

    // If not logged in, redirect and stop the function
    if (!loggedUser) {
        window.location.assign('./login.html');
        return; // Exit function to prevent error below
    }
    document.getElementById('sidebarUserName').innerText = loggedUser.fullname;
    document.getElementById('sidebarUserName').innerText = loggedUser.fullname;
    document.getElementById('userAvatar').innerText = loggedUser.fullname.charAt(0);
    document.getElementById('userAvatar2').innerText = loggedUser.fullname.charAt(0);
    document.getElementById('userAvatar3').innerText = loggedUser.fullname.charAt(0);
    users.map((user) => {
        document.getElementById('friendrequest').innerHTML += `
         <div class="friend-request">
            <div class="friend-avatar">${user.fullname.charAt(0)}</div>
            <div class="friend-info">
              <div class="friend-name">${user.fullname}</div>
              <div class="friend-mutual">29 mutual friends • 5d</div>
              <div class="friend-buttons">
                <button class="friend-btn confirm-btn" onclick="location.href='./friends.html'">Confirm</button>
                <button class="friend-btn delete-btn">Delete</button>
              </div>
            </div>
          </div>`

    })
}

checkUser();

function logout() {
    localStorage.removeItem('loggedUser');
    window.location.assign('./login.html');
}
