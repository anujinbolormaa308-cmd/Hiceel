const main = async () => {
  const response = await fetch("https://dummyjson.com/users");
  const data = await response.json();

  const usersContainer = document.getElementById("users");
  usersContainer.innerHTML = "";

  data.users.slice(0, 8).forEach((user) => {
    const div = document.createElement("div");
    div.classList.add("user");

    div.innerHTML = `
      <img src="${user.image}" alt="${user.firstName}">
      <p><strong>${user.firstName}</strong></p>
      <p>${user.email}</p>
    `;

    usersContainer.appendChild(div);
  });
};

window.addEventListener("DOMContentLoaded", main);
