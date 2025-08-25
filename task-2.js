function displayUser(userObject) {
  const card = document.getElementById("profile-card");
  card.innerHTML = "";

  for (const key in userObject) {
    if (!Object.prototype.hasOwnProperty.call(userObject, key)) continue;
    const value = userObject[key];
    if (typeof value === "object" && value !== null) continue;
    const p = document.createElement("p");
    p.innerHTML = `<strong>${key}:</strong> ${value}`;
    card.appendChild(p);
  }
}

function setupRandomUserButton() {
  const btn = document.getElementById("get-user-btn");
  btn.addEventListener("click", function () {
    const randomId = Math.floor(Math.random() * 10) + 1;
    const url = `https://jsonplaceholder.typicode.com/users/${randomId}`;

    const xhr = new XMLHttpRequest();
    xhr.open("GET", url, true);
    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const user = JSON.parse(xhr.responseText);
          sessionStorage.setItem("currentUser", JSON.stringify(user));
          displayUser(user);
        } catch (e) {
          console.error("Failed to parse user JSON:", e);
        }
      } else {
        console.error("Request failed with status:", xhr.status);
      }
    };
    xhr.onerror = function () {
      console.error("Network error while fetching user.");
    };
    xhr.send();
  });
}

function loadCachedUser() {
  const cached = sessionStorage.getItem("currentUser");
  if (cached) {
    try {
      const user = JSON.parse(cached);
      displayUser(user);
    } catch (e) {
      console.error("Failed to parse cached user:", e);
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  setupRandomUserButton();
  loadCachedUser();
});
