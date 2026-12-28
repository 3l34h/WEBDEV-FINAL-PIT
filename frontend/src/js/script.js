// API ADDRESS

var API_URL = "https://improved-space-trout-g4rq5q47jvg43wj47-8000.app.github.dev";


// LOGIN

var loginForm = document.getElementById("loginForm");

if (loginForm != null) {
    loginForm.onsubmit = async function(event) {
        event.preventDefault();

        var email = document.getElementById("email").value;
        var password = document.getElementById("password").value;
        var message = document.getElementById("message");

        try {
            var response = await axios.post(
                API_URL + "/users/login",
                {
                    email: email,
                    password: password
                }
            );

            if (response.data.status == "success") {
                localStorage.setItem("token", response.data.access_token);
                localStorage.setItem("user", JSON.stringify(response.data.data));

                window.location.href = "feed.html";
            } else {
                message.textContent = response.data.message;
            }

        } catch (error) {
            console.log(error);
            message.textContent = "Login failed. Please check your email and password.";
        }
    };
}


// FEED

var postForm = document.getElementById("postForm");

if (postForm != null) {

    var token = localStorage.getItem("token");

    if (token == null) {
        window.location.href = "login.html";
    } else {
        loadPosts();
    }

    postForm.onsubmit = async function(event) {
        event.preventDefault();

        var content = document.getElementById("postContent").value;

        try {
            await axios.post(
                API_URL + "/posts/",
                null,
                {
                    params: {
                        content: content
                    },
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            document.getElementById("postContent").value = "";

            loadPosts();

        } catch (error) {
            alert("Unable to share post. Please try again.");
            console.log(error);
        }
    };
}


// LOAD POSTS

async function loadPosts() {
    var postsContainer = document.getElementById("posts");
    var token = localStorage.getItem("token");

    try {
        var response = await axios.get(API_URL + "/posts/");

        var likedResponse = await axios.get(
            API_URL + "/posts/liked",
            {
                headers: {
                    Authorization: "Bearer " + token
                }
            }
        );

        var likedPosts = likedResponse.data;

        postsContainer.innerHTML = "";

        response.data.forEach(function(post) {

            var newPost = document.createElement("div");
            newPost.className = "post";

            var heading = document.createElement("h3");
            heading.textContent = post.name;

            var author = document.createElement("p");
            author.className = "post-author";
            author.textContent = "@ " + post.name;

            var content = document.createElement("p");
            content.className = "post-content";
            content.textContent = post.content;

            var likeButton = document.createElement("button");
            likeButton.className = "like-button";
            likeButton.type = "button";

            if (likedPosts.includes(post.id)) {
                likeButton.dataset.liked = "true";
                likeButton.textContent = "♥ Liked";
            } else {
                likeButton.dataset.liked = "false";
                likeButton.textContent = "♡ Like";
            }

            likeButton.onclick = function() {
                likePost(this, post.id);
            };

            newPost.appendChild(heading);
            newPost.appendChild(author);
            newPost.appendChild(content);
            newPost.appendChild(likeButton);

            postsContainer.appendChild(newPost);
        });

    } catch (error) {
        postsContainer.innerHTML = "Unable to load posts.";
        console.log(error);
    }
}


// LIKE AND UNLIKE

async function likePost(button, postId) {
    var token = localStorage.getItem("token");

    try {
        await axios.post(
            API_URL + "/posts/" + postId + "/like",
            null,
            {
                headers: {
                    Authorization: "Bearer " + token
                }
            }
        );

        if (button.dataset.liked == "false") {
            button.dataset.liked = "true";
            button.textContent = "♥ Liked";
        } else {
            button.dataset.liked = "false";
            button.textContent = "♡ Like";
        }

    } catch (error) {
        alert("Unable to like this post. Please try again.");
        console.log(error);
    }
}


// PROFILE

var profileName = document.getElementById("profileName");

if (profileName != null) {
    var user = JSON.parse(localStorage.getItem("user"));

    if (user == null) {
        window.location.href = "login.html";
    } else {
        document.getElementById("profileName").textContent = user.name;
        document.getElementById("profileEmail").textContent = user.email;
        document.getElementById("profilePicture").textContent =
            user.name.charAt(0).toUpperCase();
    }
}


// EDIT PROFILE

function editProfile() {
    var message = document.getElementById("profileMessage");

    message.textContent = "Profile editing is not available yet.";
}


// REGISTER

var registerForm = document.getElementById("registerForm");

if (registerForm != null) {
    registerForm.onsubmit = async function(event) {
        event.preventDefault();

        var name = document.getElementById("name").value;
        var email = document.getElementById("registerEmail").value;
        var password = document.getElementById("registerPassword").value;
        var message = document.getElementById("registerMessage");

        try {
            var response = await axios.post(
                API_URL + "/users/",
                {
                    name: name,
                    email: email,
                    password: password
                }
            );

            if (response.data.status == "success") {
                message.textContent = "Registration successful! You can now log in.";
                registerForm.reset();
            } else {
                message.textContent = response.data.message;
            }

        } catch (error) {
            console.log(error);
            message.textContent = "Registration failed. Please try again.";
        }
    };
}


// LOGOUT

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "login.html";
}