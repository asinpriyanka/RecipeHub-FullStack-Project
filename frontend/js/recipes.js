const API = "http://localhost:5001/api";


// ==============================
// GET LOGGED-IN USER ID
// ==============================

function getLoggedInUserId() {

    const userData = localStorage.getItem("user");

    if (!userData) {
        return null;
    }

    try {

        const user = JSON.parse(userData);

        return user._id || user.id;

    } catch (error) {

        return null;

    }

}


// ==============================
// CHECK CURRENT PAGE
// ==============================

function isMyRecipesPage() {

    return window.location.pathname.includes(
        "my-recipes.html"
    );

}


// ==============================
// LOAD ALL RECIPES
// ==============================

async function loadRecipes() {

    try {

        const response = await fetch(
            API + "/recipes"
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Failed to load recipes"
            );
        }

        render(data);

    } catch (error) {

        console.log(error);

    }

}


// ==============================
// LOAD MY RECIPES
// ==============================

async function loadMyRecipes() {

    try {

        const currentUserId =
            getLoggedInUserId();


        if (!currentUserId) {

            alert("Please login first.");

            window.location.href =
                "login.html";

            return;

        }


        const response = await fetch(
            API + "/recipes"
        );

        const data = await response.json();


        if (!response.ok) {

            throw new Error(
                data.message ||
                "Failed to load recipes"
            );

        }


        const myRecipes = data.filter(
            recipe =>
                recipe.author?._id === currentUserId
        );


        render(myRecipes);


    } catch (error) {

        console.log(error);

    }

}


// ==============================
// REFRESH CURRENT PAGE
// ==============================

function refreshRecipes() {

    if (isMyRecipesPage()) {

        loadMyRecipes();

    } else {

        loadRecipes();

    }

}


// ==============================
// DISPLAY RECIPES
// ==============================

function render(data) {

    const box =
        document.getElementById("recipes");


    if (!box) return;


    const currentUserId =
        getLoggedInUserId();


    box.innerHTML = data.map(recipe => {


        // Check whether current user owns recipe

        const authorId =
            recipe.author?._id ||
            recipe.author;


        const isOwner =
            currentUserId &&
            authorId &&
            authorId.toString() ===
            currentUserId.toString();


        return `

        <article class="card">

            ${recipe.image
                ? `
                    <img
                        src="http://localhost:5001${recipe.image}"
                        alt="${recipe.title}"
                        class="recipe-image"
                    >
                `
                : ""
            }


            <h3>${recipe.title}</h3>


            <p>
                ${recipe.description || ""}
            </p>


            <p>

                <b>
                    ${recipe.category || "General"}
                </b>

                · ${recipe.cookingTime || ""}

            </p>


            <p>

                By
                ${recipe.author?.name || "User"}

            </p>


            <!-- LIKE BUTTON -->

            <button
                onclick="likeRecipe('${recipe._id}')"
            >
                ❤️ Like
                (${recipe.likes?.length || 0})
            </button>


            <!-- EDIT AND DELETE FOR OWNER -->

            ${isOwner
                ? `

                    <div class="recipe-actions">

                        <button
                            onclick="editRecipe('${recipe._id}')"
                        >
                            ✏️ Edit
                        </button>


                        <button
                            onclick="deleteRecipe('${recipe._id}')"
                        >
                            🗑️ Delete
                        </button>

                    </div>

                `
                : ""
            }


            <!-- COMMENTS -->

            <div class="comments">

                <h4>

                    💬 Comments
                    (${recipe.comments?.length || 0})

                </h4>


                <div class="comment-list">

                    ${recipe.comments &&
                    recipe.comments.length > 0

                        ? recipe.comments.map(comment => `

                            <div class="comment">

                                <b>
                                    ${comment.user?.name || "User"}
                                </b>

                                <p>
                                    ${comment.text}
                                </p>

                            </div>

                        `).join("")

                        : "<p>No comments yet.</p>"
                    }

                </div>


                <!-- ADD COMMENT -->

                <div class="comment-form">

                    <input
                        type="text"
                        id="comment-${recipe._id}"
                        placeholder="Write a comment..."
                    >


                    <button
                        onclick="addComment('${recipe._id}')"
                    >
                        Post
                    </button>

                </div>

            </div>

        </article>

        `;

    }).join("") || `

        <p style="text-align:center;">
            No recipes found.
        </p>

    `;

}


// ==============================
// DELETE RECIPE
// ==============================

async function deleteRecipe(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this recipe?"
    );


    if (!confirmDelete) {

        return;

    }


    try {

        const response = await fetch(

            API + "/recipes/" + id,

            {

                method: "DELETE",

                headers: {

                    "Authorization":
                        "Bearer " +
                        localStorage.getItem("token")

                }

            }

        );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(

                data.message ||
                "Failed to delete recipe"

            );

        }


        alert(
            "Recipe deleted successfully!"
        );


        refreshRecipes();


    } catch (error) {

        alert(error.message);

    }

}


// ==============================
// EDIT RECIPE
// ==============================

async function editRecipe(id) {

    const newTitle = prompt(
        "Enter new recipe title:"
    );


    if (
        newTitle === null ||
        newTitle.trim() === ""
    ) {

        return;

    }


    const newDescription = prompt(
        "Enter new description:"
    );


    if (newDescription === null) {

        return;

    }


    const newCategory = prompt(
        "Enter new category:"
    );


    if (newCategory === null) {

        return;

    }


    const newCookingTime = prompt(
        "Enter new cooking time:"
    );


    if (newCookingTime === null) {

        return;

    }


    try {

        const response = await fetch(

            API + "/recipes/" + id,

            {

                method: "PUT",

                headers: {

                    "Content-Type":
                        "application/json",

                    "Authorization":
                        "Bearer " +
                        localStorage.getItem("token")

                },


                body: JSON.stringify({

                    title:
                        newTitle.trim(),

                    description:
                        newDescription.trim(),

                    category:
                        newCategory.trim(),

                    cookingTime:
                        newCookingTime.trim()

                })

            }

        );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(

                data.message ||
                "Failed to update recipe"

            );

        }


        alert(
            "Recipe updated successfully!"
        );


        refreshRecipes();


    } catch (error) {

        alert(error.message);

    }

}


// ==============================
// LIKE / UNLIKE RECIPE
// ==============================

async function likeRecipe(id) {

    try {

        const response = await fetch(

            API + "/recipes/" + id + "/like",

            {

                method: "POST",

                headers: {

                    "Authorization":
                        "Bearer " +
                        localStorage.getItem("token")

                }

            }

        );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(

                data.message ||
                "Please login to like recipes"

            );

        }


        refreshRecipes();


    } catch (error) {

        alert(error.message);

    }

}


// ==============================
// ADD COMMENT
// ==============================

async function addComment(id) {

    try {

        const input =
            document.getElementById(
                "comment-" + id
            );


        const text =
            input.value.trim();


        if (!text) {

            alert(
                "Please enter a comment"
            );

            return;

        }


        const response = await fetch(

            API +
            "/recipes/" +
            id +
            "/comments",

            {

                method: "POST",

                headers: {

                    "Content-Type":
                        "application/json",

                    "Authorization":
                        "Bearer " +
                        localStorage.getItem("token")

                },


                body: JSON.stringify({

                    text: text

                })

            }

        );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(

                data.message ||
                "Failed to post comment"

            );

        }


        refreshRecipes();


    } catch (error) {

        alert(error.message);

    }

}


// ==============================
// ADD RECIPE WITH IMAGE
// ==============================

async function addRecipe() {

    try {

        const formData =
            new FormData();


        formData.append(

            "title",

            document
                .getElementById("title")
                .value

        );


        formData.append(

            "category",

            document
                .getElementById("category")
                .value

        );


        formData.append(

            "cookingTime",

            document
                .getElementById("time")
                .value

        );


        formData.append(

            "description",

            document
                .getElementById("description")
                .value

        );


        // INGREDIENTS

        const ingredients =
            document
                .getElementById("ingredients")
                .value
                .split("\n")
                .filter(
                    item =>
                        item.trim() !== ""
                );


        formData.append(

            "ingredients",

            JSON.stringify(ingredients)

        );


        // INSTRUCTIONS

        const instructions =
            document
                .getElementById("instructions")
                .value
                .split("\n")
                .filter(
                    item =>
                        item.trim() !== ""
                );


        formData.append(

            "instructions",

            JSON.stringify(instructions)

        );


        // IMAGE

        const imageInput =
            document.getElementById(
                "image"
            );


        if (

            imageInput &&
            imageInput.files.length > 0

        ) {

            formData.append(

                "image",

                imageInput.files[0]

            );

        }


        // SEND RECIPE

        const response = await fetch(

            API + "/recipes",

            {

                method: "POST",

                headers: {

                    "Authorization":
                        "Bearer " +
                        localStorage.getItem("token")

                },


                body: formData

            }

        );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(

                data.message ||
                "Failed to publish recipe"

            );

        }


        const msg =
            document.getElementById("msg");


        if (msg) {

            msg.textContent =
                "Recipe published successfully!";

        }


        setTimeout(() => {

            window.location.href =
                "index.html";

        }, 1000);


    } catch (error) {

        const msg =
            document.getElementById("msg");


        if (msg) {

            msg.textContent =
                error.message;

        }

    }

}


// ==============================
// SEARCH RECIPES
// ==============================

const search =
    document.getElementById("search");


if (search) {

    search.addEventListener(

        "input",

        async () => {

            try {

                const response =
                    await fetch(
                        API + "/recipes"
                    );


                const data =
                    await response.json();


                const searchText =
                    search.value
                        .toLowerCase();


                const filtered =
                    data.filter(
                        recipe =>
                            recipe.title
                                .toLowerCase()
                                .includes(
                                    searchText
                                )
                    );


                render(filtered);


            } catch (error) {

                console.log(error);

            }

        }

    );

}


// ==============================
// LOAD CORRECT PAGE
// ==============================

if (isMyRecipesPage()) {

    loadMyRecipes();

} else {

    loadRecipes();

}