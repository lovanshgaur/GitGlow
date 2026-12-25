// GitGlow - app.js

import cacheChecker from "./scripts/cacheChecker.js";
import glowFetch from "./scripts/Fetch.js";

// Import Functions

// Variables
const baseURL = `https://api.github.com/users/`;
const sampleUser = "octocat";

// init
async function init() {
  const data = await fetchData(sampleUser);
  console.log(data);
}

// Utility
function cacheValidator(cacheKey) {
  const cache = cacheChecker(cacheKey);
  if (!cache) {
    return null;
  }
  console.log("fetched from cache");
  return cache;
}

// fetch userdata
async function fetchData(username) {
// checking cache
  let data;
  let cacheKey = username.trim().toLowerCase();
  data = cacheValidator(cacheKey);
  if (data) {
    return data;
  }

  const result = await glowFetch(
    `${baseURL}${encodeURIComponent(username.trim())}`
  );
  if (!result) {
    return null;
  }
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
window.addEventListener("DOMContentLoaded", () => {
  init();
});
