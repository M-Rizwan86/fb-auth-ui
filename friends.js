let friendsarea = document.getElementById("friends-container");
const users = JSON.parse(localStorage.getItem("user")) || [];
let loggedInUser = JSON.parse(localStorage.getItem("loggedUser")) || {};

function showFriend() {
  friendsarea.innerHTML = "";
  document.getElementById('sidebarUserName').innerHTML = loggedInUser.fullname;
  let otherUser = users.filter(user => user.id !== loggedInUser.id);

  otherUser.forEach((e) => {
    let isfriend = loggedInUser.friends?.includes(e.id);
    friendsarea.innerHTML += `
      <div id="fb" style="margin-bottom: 10px; margin-left: 100px;">
        <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" height="100" width="100" alt="Image of woman">
        <p id="info"><b>${e.fullname}</b> <br> <span>14 mutual friends</span></p>
        <div id="button-block">
          ${isfriend ? `
            <p style='color: white; background-color: green;'>Already Added</p><br><div id="delete" style="cursor: pointer;" onClick="removeFriend(${e.id})">remove friend</div>` : `
            <div id="confirm" style="cursor: pointer;" onClick="addFriend(${e.id})">Confirm</div>
            
          `}
        </div>
      </div>`;
  });
}

function addFriend(userId) {
  if (!loggedInUser.friends) {
    loggedInUser.friends = [];
  }

  if (!loggedInUser.friends.includes(userId)) {
    loggedInUser.friends.push(userId);
  }

  // Update loggedUser in localStorage
  localStorage.setItem("loggedUser", JSON.stringify(loggedInUser));

  // Update user in users array
  let index = users.findIndex(user => user.id === loggedInUser.id);
  if (index !== -1) {
    users[index] = loggedInUser;
  }

  localStorage.setItem("user", JSON.stringify(users));

  showFriend(); // Refresh UI
}

showFriend();

function removeFriend(userId) {
  if (loggedInUser.friends) {
    // Step 1: Find the index of the friend ID
    let index = loggedInUser.friends.indexOf(userId);

    // Step 2: If it exists, remove it using splice
    if (index !== -1) {
      loggedInUser.friends.splice(index, 1);
    }

    // Step 3: Save updated loggedUser in localStorage
    localStorage.setItem("loggedUser", JSON.stringify(loggedInUser));

    // Step 4: Also update in full users array
    let userIndex = users.findIndex(user => user.id === loggedInUser.id);
    if (userIndex !== -1) {
      users[userIndex] = loggedInUser;
      localStorage.setItem("user", JSON.stringify(users));
    }
  }

  // Step 5: Refresh UI
  showFriend();
}
