import { fetchChirps } from "./postbox.js";   // borrow Faryal's "load the feed" function

// tags.js · Part 4 · Dina · Top tags today and the tag pills
//
// What this file does:
//   1. Get the 100 newest posts from the Hyper Chirp API
//   2. Count how often each tag is used
//   3. Pick #FED28 + the 2 busiest tags
//   4. Write them onto the 3 moons
//
// Tag rule (team): 5 letters at most, in CAPITALS.

async function loadTags() {
  try {
    // STEP 1 · Get the posts
    const response = await fetch("https://hyperchirp.vercel.app/api/chirps?limit=100");

    if (!response.ok) {
      throw new Error("Could not get posts");
    }

    const chirps = await response.json();

    // STEP 2 · Count the tags
    const tagTally = {};                          // the tally sheet: which tag, how many times

    chirps.forEach(function (chirp) {             // look at each post, one by one
      if (!chirp.tag) return;                     // no tag → skip

      const cleanTag = chirp.tag.replace("#", "").trim();

      if (cleanTag === "") return;                // empty → skip
      if (cleanTag.length > 5) return;            // too long → skip
      if (cleanTag === "FED28") return;           // always shown anyway → skip

      if (tagTally[cleanTag]) {
        tagTally[cleanTag] = tagTally[cleanTag] + 1;     // seen before → add 1
      } else {
        tagTally[cleanTag] = 1;                          // new → start at 1
      }
    });

    // STEP 3 · Pick FED28 + the 2 busiest tags
    const tagNames = Object.keys(tagTally);       // just the names: [ex. "HELP", "JS", "IDEAS"]

    tagNames.sort(function (a, b) {               // put them in order
      return tagTally[b] - tagTally[a];           // the tag with more marks goes first
    });                                           // now: ["JS", "IDEAS", "HELP"]

    const moon1 = "FED28";                        // purple moon: always FED28
    const moon2 = tagNames[0];                    // green moon: the busiest tag
    const moon3 = tagNames[1];                    // blue moon: the 2nd busiest

    // STEP 4 · Write the tags onto the moons
    const moonLabel1 = document.querySelector(".plate-1 .moon-tag");   // the name tag on moon 1
    const moonLabel2 = document.querySelector(".plate-2 .moon-tag");   // the name tag on moon 2
    const moonLabel3 = document.querySelector(".plate-3 .moon-tag");   // the name tag on moon 3

    moonLabel1.textContent = "#" + moon1;           // write "#FED28" on moon 1
    document.querySelector(".pill-1").textContent = "#" + moon1; //write #FED28 on pill 1

    if (moon2) {                                    // is there a busy tag?
      moonLabel2.textContent = "#" + moon2;         // yes → write that tag on moon 2
      document.querySelector(".pill-2").textContent = "#" + moon2;    // yes → same tag on pill 2
    } else {
      document.querySelector(".plate-2").style.display = "none";   // no → hide moon 2
      document.querySelector(".pill-2").hidden = true;            // no  → hide pill 2
    }

    if (moon3) {                                    // is there a 2nd busy tag?
      moonLabel3.textContent = "#" + moon3;         // yes → write it on moon 3
      document.querySelector(".pill-3").textContent = "#" + moon3;    // yes → same tag on pill 3
    } else {
      document.querySelector(".plate-3").style.display = "none";   // no → hide moon 3
      document.querySelector(".pill-3").hidden = true;            // no  → hide pill 3
    }

  } catch (error) {
    console.log(error);
  }
}

loadTags();

// STEP 5 · Click a moon → show only that tag's posts
const moons = document.querySelectorAll(".moon, .pill");   // all moons and pills

moons.forEach(function (moon) {
  moon.addEventListener("click", function () {              // when a moon is clicked:
    let tag = moon.textContent.replace("#", "").trim();   //  "#FED28" → "FED28"
    
    moons.forEach(function (otherMoon) {
        otherMoon.classList.remove("is-active");
        otherMoon.setAttribute("aria-pressed", "false");
    });
    moon.classList.add("is-active");                        // …and put it on this one
    moon.setAttribute("aria-pressed", "true");

    fetchChirps(tag);                                       // reload the feed with only that tag

    document.querySelector("#tag-bar-name").textContent = "#" + tag.toUpperCase();  // write the tag in the bar with #
    document.querySelector("#tag-bar").hidden = false;                // show the bar
    document.querySelector(".pill-all").classList.remove("is-active");
    document.querySelector(".pill-all").setAttribute("aria-pressed", "false");
  });
});

// STEP 6 · "Show all posts" → back to the whole feed
const showAll = document.querySelector("#show-all");

showAll.addEventListener("click", function () {            // when it's clicked:
  moons.forEach(function (moon) {                          // take the ring off all moons
    moon.classList.remove("is-active");
    moon.setAttribute("aria-pressed", "false");
  });
  document.querySelector(".pill-all").classList.add("is-active");
  document.querySelector(".pill-all").setAttribute("aria-pressed", "true");
  document.querySelector("#tag-bar").hidden = true;        // hide the bar again
  fetchChirps();                                           // no tag → all posts
});

// Saturn does the same as "Show all posts"
document.querySelector(".saturn").addEventListener("click", function () {
  showAll.click();
});

// "All posts" in the pills row does the same as "Show all posts"
document.querySelector(".pill-all").addEventListener("click", function () {
  showAll.click();
});