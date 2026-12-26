// GitGlow - app.js

import cacheChecker from "./scripts/cacheChecker.js";
import glowFetch from "./scripts/Fetch.js";
import { renderUserData, renderRepoData } from "./scripts/Render.js";

// Import Functions

// Variables
const baseURL = `https://api.github.com/users/`;
const sampleUser = "octocat";

// init
async function init() {
  const userData = await fetchData(sampleUser);
  if (userData) {
    renderUserData(userData);
  }
  const repoData = await fetchRepos(sampleUser);
  if (repoData) {
    renderRepoData(repoData);
  }
}

// Utility
function cacheValidator(cacheKey) {
  const cache = cacheChecker(cacheKey);
  if (!cache) {
    return null;
  }
  console.log(cacheKey, "fetched from cache");
  return cache;
}

// fetch userdata
async function fetchData(username) {
  let data;
  // checking cache
  let cacheKey = username.trim().toLowerCase();
  data = cacheValidator(cacheKey);
  if (data) {
    return data;
  }
  // new fetch
  const result = await glowFetch(
    `${baseURL}${encodeURIComponent(username.trim())}`
  );
  if (!result) return null;
  data = {
    login: result.login,
    avatar: result.avatar_url,
    url: result.html_url,
    name: result.name,
    company: result.company,
    blog: result.blog,
    location: result.location,
    email: result.email,
    hireable: result.hireable,
    bio: result.bio,
    twitter_username: result.twitter_username,
    public_repos: result.public_repos,
    followers_count: result.followers,
    following_count: result.following,
    created_at: result.created_at,
    updated_at: result.updated_at
  };
  console.log("fetched from api");
  const key = `gitglow:${cacheKey}`;
  localStorage.setItem(key, JSON.stringify(data));
  return data;
}
// fetch user repos
async function fetchRepos(username) {
  const allRepo = `per_page=100`;
  const sortRepo = `sort=pushed`;
  let repoData;
  // checking cache
  let cacheKey = `repos:${username.trim().toLowerCase()}`;
  repoData = cacheValidator(cacheKey);
  if (repoData) {
    return repoData;
  }
  // new fetch
  const result = await glowFetch(
    `${baseURL}${encodeURIComponent(username.trim())}/repos`
  );
  if (!result) return null;
  repoData = [];
  result.forEach((repo) => {
    let repoObj = {
      name: repo.name,
      description: repo.description,
      html_url: repo.html_url || null,
      homepage: repo.homepage || null,
      language: repo.language,
      stargazers_count: repo.stargazers_count,
      fork: repo.fork,
      forks_count: repo.forks_count,
      pushed_at: repo.pushed_at,
      topics: repo.topics,
      archived: repo.archived,
      created_at: repo.created_at
    };
    repoData.push(repoObj);
  });
  console.log("repos fetched from api");
  const key = `gitglow:${cacheKey}`;
  localStorage.setItem(key, JSON.stringify(repoData));
  return repoData;
}

window.addEventListener("DOMContentLoaded", () => {
  init();
});
