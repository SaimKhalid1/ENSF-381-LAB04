const API_URL = "https://69a2100abe843d692bd0b53b.mockapi.io/users_api";

// DOM elements
const userGrid = document.getElementById("userGrid");
const viewToggleBtn = document.getElementById("viewToggleBtn");
const deleteIdInput = document.getElementById("deleteIdInput");
const deleteBtn = document.getElementById("deleteBtn");
const sortByGroupBtn = document.getElementById("sortByGroupBtn");
const sortByIdBtn = document.getElementById("sortByIdBtn");

let users = [];

// Render function
function render(arr) {
  userGrid.innerHTML = arr.map(user => `
    <article class="user-card">
      <h3>${user.first_name}</h3>
      <p>first_name: ${user.first_name}</p>
      <p>user_group: ${user.user_group}</p>
      <p>id: ${user.id}</p>
    </article>
  `).join("");
}

// Fetch users
async function retrieveData() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Failed to fetch data");

    users = await response.json();
    console.log("Users array:", users); // Screenshot this
    render(users);
  } catch (error) {
    console.error("Error:", error);
  }
}

// Toggle view
viewToggleBtn.addEventListener("click", () => {
  if (userGrid.classList.contains("grid-view")) {
    userGrid.classList.remove("grid-view");
    userGrid.classList.add("list-view");
  } else {
    userGrid.classList.remove("list-view");
    userGrid.classList.add("grid-view");
  }
});

// Sort by user_group
sortByGroupBtn.addEventListener("click", () => {
  users.sort((a, b) => Number(a.user_group) - Number(b.user_group));
  render(users);
});

// Sort by id
sortByIdBtn.addEventListener("click", () => {
  users.sort((a, b) => Number(a.id) - Number(b.id));
  render(users);
});

// Delete user
deleteBtn.addEventListener("click", async () => {
  const id = deleteIdInput.value.trim();

  if (!id) {
    console.error("No ID entered");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) throw new Error("Delete failed");

    users = users.filter(user => user.id !== id);
    render(users);
    deleteIdInput.value = "";

  } catch (error) {
    console.error("Delete error:", error);
  }
});

// Run on page load
retrieveData();