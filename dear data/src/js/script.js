<!-- LOGIN --> 

var loginForm = document.getElementById("loginForm");

if (loginForm != null) {
    loginForm.onsubmit = function(event) {
        event.preventDefault();

        var email = document.getElementById("email").value;
        var password = document.getElementById("password").value;
        var message = document.getElementById("message");

        if (email != "" && password != "") {
            window.location.href = "feed.html";
        } else {
            message.innerHTML = "Please enter your email and password.";
        }
    };
}


<!-- feed --> 

var postForm = document.getElementById("postForm");

if (postForm != null) {
    postForm.onsubmit = function(event) {
        event.preventDefault();

        var content = document.getElementById("postContent").value;
        var visibility = document.getElementById("postVisibility").value;
        var posts = document.getElementById("posts");

        if (content != "") {
            var newPost = document.createElement("div");

            newPost.className = "post";

            var heading = document.createElement("h3");
            heading.innerHTML = "You";

            var author = document.createElement("p");
            author.className = "post-author";
            author.innerHTML = "@youraccount · " + visibility;

            var postContent = document.createElement("p");
            postContent.className = "post-content";
            postContent.textContent = content;

            var likeButton = document.createElement("button");
            likeButton.className = "like-button";
            likeButton.type = "button";
            likeButton.innerHTML = "♡ Like";
            likeButton.onclick = function() {
                likePost(this);
            };

            newPost.appendChild(heading);
            newPost.appendChild(author);
            newPost.appendChild(postContent);
            newPost.appendChild(likeButton);

            posts.insertBefore(newPost, posts.firstChild);

            document.getElementById("postContent").value = "";
        }
    };
}

function likePost(button) {
    if (button.innerHTML == "♡ Like") {
        button.innerHTML = "♥ Liked";
    } else {
        button.innerHTML = "♡ Like";
    }
}



<!-- profile -->


function editProfile() {
    var message = document.getElementById("profileMessage");

    message.innerHTML = "yahay";
}
