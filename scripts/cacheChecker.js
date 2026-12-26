// cacheChecker.js
export default function cacheChecker(cacheKey) {
  const key = `gitglow:${cacheKey}`;
  try {
    let keyData = localStorage.getItem(key);
    if (keyData !== null) {
      console.log(`${cacheKey} exists!`);
      return JSON.parse(keyData);
    } else {
      console.log(`${cacheKey} does not exist!`);
      return null;
    }
  } catch (error) {
    console.error("Cache error:", error);
    return null;
  }
}
