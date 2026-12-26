// Variables
const profile = document.getElementById("profile");
const repos = document.getElementById("repos");

// Render UserData
function renderUserData(userdata) {
  profile.innerHTML = "";
  const avatar = userdata.avatar;
  const username = userdata.login;
  const name = userdata.name;
  const repoCount = userdata.public_repos;
  const followers = userdata.followers_count;
  const following = userdata.following_count;
  const company = userdata.company;
  const blog = userdata.blog;
  const url = userdata.url;

  const card = document.createElement("div");
  card.innerHTML = `
    <div class="avatar">
      <img src="${avatar}" alt="${username}">
    </div>
    <div class="userdata">
      <h3>${username}</h3>
      <h4>${name}</h4>
      <span>Company: ${company}</span>
      <div>
        <span>Repos: ${repoCount}</span>
        <span>Followers: ${followers}</span>
        <span>Following: ${following}</span>
      </div>
      <div>
        <span><a href="${blog}">Blog</a></span>
        <span><a href="${url}">Github</a></span>
      </div>
    </div>
  `;
  profile.appendChild(card);
}

// Render RepoData
function renderRepoData(repoData) {
  repos.innerHTML = "";
  repoData.forEach((repo) => {
    const repoCard = document.createElement("div");
    repoCard.classList.add("repoCard");
    const name = repo.name;
    const language = repo.language;
    const fork = repo.forks_count;
    const homepage = repo.homepage;
    const stars = repo.stargazers_count;
    const url = repo.html_url;
    const topics = repo.topics;

    repoCard.innerHTML = `
        <h3>${name}</h3>
        <span>${stars}</span>
        <span><a href="${url}">Visit</a></span>
    `;
    repos.appendChild(repoCard);
  });
}
export { renderUserData, renderRepoData };

