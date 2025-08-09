let loggedUser = JSON.parse(localStorage.getItem('loggedUser'));
let users = JSON.parse(localStorage.getItem('user')) || [];
function checkUser() {

 
  if (!loggedUser) {
    window.location.assign('./login.html');
    return; 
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
class posts {
  constructor(id, owner, content) {
    this.id = id;
    this.owner = owner;
    this.content = content;
    this.timestamp = new Date().toISOString();
    this.likes = 0;
    this.comments = [];
  }
  addLike() {
    this.likes++;
  }
}


function createPost() {
  let inputField = document.getElementById('input-field');
  if (inputField.value.trim() === "") {
    alert("Please enter some content for the post.");
    return;
  }
  let postContent = inputField.value;
  let owner = JSON.parse(localStorage.getItem("loggedUser"));
  delete owner.password;

  let newPost = new posts(Date.now(), owner, postContent);
  console.log(postContent);
  let freshOwner = JSON.parse(localStorage.getItem("loggedUser"));
  freshOwner.posts.push(newPost);
  localStorage.setItem('loggedUser', JSON.stringify(freshOwner))
  let loggedInUser = freshOwner
  let users = JSON.parse(localStorage.getItem("user")) || [];
  let index = users.findIndex(user => user.id === loggedInUser.id);
  if (index !== -1) {
    users[index] = loggedInUser;
  }
  localStorage.setItem("user", JSON.stringify(users));
  inputField.value = "";
  renderPosts();

}
let postsContainer = document.getElementById("posts-container");

function renderPosts() {
  postsContainer.innerHTML = "";
  let user = JSON.parse(localStorage.getItem("loggedUser"));
  let posts = user.posts;
  // Clear existing posts
  posts.reverse().forEach((post) => {
    postsContainer.innerHTML += `
    <div class="feed-post">
    <div class="post-header">
      <div class="post-avatar">D</div>
      <div class="post-info">
        <div class="post-author">
          ${post.owner.fullname}
          <i class="fas fa-check-circle verified-badge"></i>
        </div>
        <div class="post-time">$${post.timestamp}</div>
      </div>
    </div>
    <div class="post-content">
      ${post.content}
      <br><br>
    </div>

    <div class="post-actions-bar">
      <div class="post-action" onclick="${post.addLike}">
        <i class="fas fa-thumbs-up"></i>
        <span>Like</span>
      </div>
      <div class="post-action">
        <i class="fas fa-comment"></i>
        <span>Comment</span>
      </div>
      <div class="post-action">
        <i class="fas fa-share"></i>
        <span>Share</span>
      </div>
    </div>
  </div>
    `;

  });
}
renderPosts()