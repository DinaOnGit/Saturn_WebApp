// feed.js · Part 4 · Dina · Feed states: loading and error

const loadingBox = document.querySelector("#feed-loading");
const errorBox = document.querySelector("#feed-error");
const postList = document.querySelector("#post-list");

export function showState(state) {
    loadingBox.hidden = true;
    errorBox.hidden = true;
    postList.hidden = true;
  
    if (state === "loading") {
      loadingBox.hidden = false;
    } else if (state === "error") {
      errorBox.hidden = false;
    } else {
      postList.hidden = false;
    }
  }

  document.querySelector("#feed-retry").addEventListener("click", function () {
    document.dispatchEvent(new CustomEvent("saturn:retry-feed"));
  });
