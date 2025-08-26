
    const postList = document.getElementById("postList");
    const postDetails = document.getElementById("postDetails");


    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(response => response.json())
      .then(posts => {
        posts.forEach(post => {
          const postItem = document.createElement("div");
          postItem.classList.add("post-item");
          postItem.textContent = post.title;
          
        
          postItem.addEventListener("click", () => {
            showPostDetails(post);
          });

          postList.appendChild(postItem);
        });
      })
      .catch(error => console.error("Error fetching posts:", error));

    function showPostDetails(post) {
      postDetails.innerHTML = `
        <h2>Post ID: ${post.id}</h2>
        <h3>${post.title}</h3>
        <p><strong>Body:</strong> ${post.body}</p>
        <p><strong>User ID:</strong> ${post.userId}</p>
      `;
    }
