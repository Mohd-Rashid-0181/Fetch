const inputData = document.querySelector(".inputData");
const btn = document.querySelector(".btn");
const img = document.querySelector(".avatar");
const name = document.querySelector(".name");
const username = document.querySelector(".username");
const bio = document.querySelector(".bio");
const repo = document.querySelector("#repo");
const folowers = document.querySelector("#folowers");
const following = document.querySelector("#following");

btn.addEventListener("click", async () => {
  const URL = `https://api.github.com/users/${inputData.value}`;

  const data = await fetch(URL).then((req) => req.json());

  console.log(data);
  name.textContent = data.name;
  username.textContent = data.login;
  bio.textContent = data.bio;

  img.src = data.avatar_url;

  repo.textContent = data.public_repos;
  folowers.textContent = data.followers;
  following.textContent = data.following;
});
