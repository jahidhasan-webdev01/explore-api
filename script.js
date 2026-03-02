const allArea = ["post-container", "comment-container"]

function hideAllContainer() {
    allArea.forEach((containerName) => {
        document.getElementById(`${containerName}`).classList.add("hidden")
    })
}

hideAllContainer();

const loadPost = () => {
    hideAllContainer();
    document.getElementById("current-tab").innerText = "loading...";
    document.getElementById("empty").classList.add("hidden");

    const url = "https://jsonplaceholder.typicode.com/posts";
    fetch(url)
        .then((res) => res.json())
        .then((data) => displayPosts(data))
}

const loadComments = () => {
    hideAllContainer();
    document.getElementById("current-tab").innerText = "loading...";
    document.getElementById("empty").classList.add("hidden");

    const url = "https://jsonplaceholder.typicode.com/comments";

    fetch(url)
        .then((res) => res.json())
        .then((data) => displayComments(data))
}

const displayPosts = (postsData) => {
    const postContainer = document.getElementById("post-container");
    postContainer.classList.remove("hidden");
    postContainer.innerHTML = "";

    postsData.forEach((post) => {
        const card = document.createElement("div");
        card.classList.add("card")
        card.innerHTML = `
            <h2>
                <span class="number">${post.id}</span>
                ${post.title}
            </h2>
            <p>${post.body}</p>
        `

        postContainer.appendChild(card);
    })

    document.getElementById("current-tab").innerText = "All Posts"
    document.getElementById("empty").classList.add("hidden");
}

const displayComments = (commentsData) => {
    const commentContainer = document.getElementById("comment-container");
    commentContainer.classList.remove("hidden");
    commentContainer.innerHTML = "";

    commentsData.forEach((comment) => {
        const card = document.createElement("div");
        card.classList.add("card")
        card.innerHTML = `
            <h2>
                <span class="number">${comment.id}</span>
                ${comment.name}
            </h2>
            <p>Email: ${comment.email}</p>
            <p>${comment.body}</p>
        `

        commentContainer.appendChild(card);
    })

    document.getElementById("current-tab").innerText = "All Comments";
    document.getElementById("empty").classList.add("hidden");
}