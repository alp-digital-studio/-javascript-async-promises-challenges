const users = [
    { id: 1, name: "Ali", age: 21 },
    { id: 2, name: "Leyla", age: 23 },
    { id: 3, name: "Murad", age: 20 }
];

const posts = [
    { id: 1, userId: 1, title: "Learning JavaScript" },
    { id: 2, userId: 1, title: "My First Project" },
    { id: 3, userId: 2, title: "Web Development" },
    { id: 4, userId: 3, title: "Async Programming" },
    { id: 5, userId: 3, title: "Understanding Promises" }
];

// Get User Function
function getUser(userId) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            let user = users.find(function(item) {
                return item.id === userId;
            });

            if (user) {
                resolve(user);
            } else {
                reject("User not found!");
            }
        }, 1000);
    });
}

// Get User Posts Function
function getUserPosts(userId) {
    return new Promise(function(resolve) {
        setTimeout(function() {
            let userPosts = posts.filter(function(post) {
                return post.userId === userId;
            });

            resolve(userPosts);
        }, 1500);
    });
}

// Part 1 — Promise Chaining
function loadUserWithPromises(userId) {
    getUser(userId)
        .then(function(user) {
            return getUserPosts(userId).then(function(userPosts) {
                return {
                    user: user,
                    posts: userPosts
                };
            });
        })
        .then(function(result) {
            console.log("User:", result.user);
            console.log("Posts:", result.posts);
        })
        .catch(function(error) {
            console.log(error);
        });
}

// Part 2 — Async/Await
async function loadUserWithAsyncAwait(userId) {
    try {
        let user = await getUser(userId);
        let userPosts = await getUserPosts(userId);

        console.log("User:", user);
        console.log("Posts:", userPosts);
    } catch (error) {
        console.log(error);
    }
}

// Run — Part 1
loadUserWithPromises(1);

// Run — Part 2
// loadUserWithAsyncAwait(2);

// Error Test
// loadUserWithAsyncAwait(99);