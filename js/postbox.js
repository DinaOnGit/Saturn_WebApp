import { showState } from "./feed.js";
const url = `https://hyperchirp.vercel.app/api/chirps`;
const inputBox = document.querySelector('#post-form');
const textBox = document.querySelector('#post-text');
const emoji = document.querySelectorAll('.mood');
const counter = document.querySelector('#char-count');
const button = document.querySelector('#post-button');
const feed = document.querySelector('#post-list');
const emptyMessage = document.querySelector('#empty-message');
const currentUser = document.querySelector('#current-user');
const avatar = document.querySelector('.postbox-avatar');
const anonymousBox = document.querySelector('#anonymous');
const feedState = document.querySelector('#feed-state');

document.addEventListener('saturn:retry-feed', function () {
    fetchChirps();
});

//changing avatar and name according to who signed in
let myName = 'Jane Bond';      
let myAvatar = avatar.src;   

// someone signs in right now: Tai's code sends this message
document.addEventListener('saturn:signin', function (event) {
    useSession(event.detail);
});

// the page reloads: Tai saved the person in localStorage
function loadSavedSession() {
    const savedText = localStorage.getItem('saturn:session');
    if (savedText === null) {
        return null;
    }
    return JSON.parse(savedText);
}

function useSession(session) {
    if (session === null) {
        return;   // nobody signed in yet
    }

    if (session.method === 'github') {
        showUser(session.profile.name, session.profile.avatarUrl);
        anonymousBox.checked = false;
        anonymousBox.disabled = false;
    }

    if (session.method === 'anonymous') {
        anonAvatar = randomAnonAvatar();
        showUser('Anonymous', anonAvatar);
        anonymousBox.checked = true;
        anonymousBox.disabled = true;
    }
}


function showUser(name, photo) {
    myName = name;
    myAvatar = photo;
    currentUser.textContent = name;   // the name after "Posting as"
    avatar.src = photo;               // the small round photo
}

const ANON_AVATARS = [
    'images/anon-1.svg',
    'images/anon-2.svg',
    'images/anon-3.svg'
];

const POSTS_PER_PAGE = 7;
const MAX_LIKES = 20;   // a post can't get more likes than this

let selectedButton = '';
let allChirps = [];
let shownCount = 0;
let anonAvatar = '';

//mood selection
const MOOD_EMOJI = {
    Positive: '😊',
    Neutral: '😐',
    Negative: '😤',
    Chaotic: '🤪'
};

const loadMoreButton = document.createElement('button');
loadMoreButton.type = 'button';
loadMoreButton.classList.add('load-more');
loadMoreButton.textContent = 'Load more';
loadMoreButton.hidden = true;
feed.after(loadMoreButton);



if (textBox.value.length === 0) {
    button.disabled = true;
}
else {
    button.disabled = false;
}



textBox.addEventListener('input', function () {
    counter.textContent = textBox.value.length + ' / 280';
    if (textBox.value.length === 0) {
        button.disabled = true;
    }
    else {
        button.disabled = false;
    }
});



emoji.forEach(function (moodButton) {
    moodButton.addEventListener('click', function () {
        emoji.forEach(function (b) {
            b.classList.remove('is-selected');
        });
        moodButton.classList.add('is-selected');
        selectedButton = moodButton.dataset.mood;
    });
});



function randomAnonAvatar() {
    const position = Math.floor(Math.random() * ANON_AVATARS.length);
    return ANON_AVATARS[position];
}

anonymousBox.addEventListener('change', function () {
    if (anonymousBox.checked) {
        anonAvatar = randomAnonAvatar();
        currentUser.textContent = 'Anonymous';
        avatar.src = anonAvatar;
    } else {
        currentUser.textContent = myName;
        avatar.src = myAvatar;
    }
});


function safe(text) {
    const div = document.createElement('div');
    div.textContent = text;   
    return div.innerHTML;     
}

function timeAgo(dateText) {
    const minutes = Math.floor((Date.now() - new Date(dateText)) / 60000);
    if (minutes < 1) return 'now';
    if (minutes < 60) return minutes + ' min';
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return hours + ' h';
    return Math.floor(hours / 24) + ' d';
}

function pickAvatarFor(id) {
    let total = 0;
    for (const letter of String(id)) {
        total = total + letter.charCodeAt(0);
    }
    return ANON_AVATARS[total % ANON_AVATARS.length];
}

function loading(state) {
    button.disabled = state;
    textBox.disabled = state;
    // someone who signed in as Anonymous can't untick the box (they have no GitHub name)
    if (myName === 'Anonymous') {
        anonymousBox.disabled = true;
    } else {
        anonymousBox.disabled = state;
    }
}


export async function fetchChirps(tag) {         // tag = the moon that was clicked
    showState("loading");
    loadMoreButton.hidden = true;
    try {
        let address = url;                       // start with the normal address (all posts)
        if (tag) {                               // if someone clicked a moon…
            address = url + '?tag=' + tag;       // …ask only for that tag's posts
        }
        const response = await fetch(address);
        if (!response.ok) throw new Error('HTTP ' + response.status);
        allChirps = await response.json();   

        feed.innerHTML = '';                  
        shownCount = 0;                       
        emptyMessage.hidden = allChirps.length > 0;

        showMore();
        showState("posts");                           
    } catch (error) {
        console.error(error);
        showState("error");
    }
}


function showMore() {
    const nextChirps = allChirps.slice(shownCount, shownCount + POSTS_PER_PAGE);

    nextChirps.forEach(chirp => {
        feed.appendChild(renderCard(chirp));
    });

    shownCount = shownCount + nextChirps.length;

    
    loadMoreButton.hidden = shownCount >= allChirps.length;
}

loadMoreButton.addEventListener('click', showMore);



function renderCard(chirp) {
    const { author_name, author_avatar, content, likes, id, tag, sentiment, created_at, is_anonymous } = chirp;

    const li = document.createElement('li');
    li.classList.add('post');

    const name = is_anonymous ? 'Anonymous' : author_name;
    const photo = author_avatar || pickAvatarFor(id);
    // the server stores the mood as a word: turn it back into its emoji (empty if there is none)
    const moodHTML = MOOD_EMOJI[sentiment]
        ? `<span class="post-mood" role="img" aria-label="Mood: ${sentiment}" title="${sentiment}">${MOOD_EMOJI[sentiment]}</span>`
        : '';
    const tagHTML = tag ? `<span class="tag tag-blue tag-label">#${safe(tag)}</span>` : '';

    li.innerHTML = `
        <img class="avatar" src="${safe(photo)}" alt="">
        <div class="post-body">
            <div class="post-header">
                <span class="post-name">${safe(name)}</span>
                ${moodHTML}
                <span class="post-meta">${timeAgo(created_at)}</span>
            </div>
            <p class="post-text">${safe(content)}</p>
            <div class="post-footer">
                ${tagHTML}
                <button type="button" class="orbits like-btn" aria-label="Like this post">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="5"/>
                        <ellipse cx="12" cy="12" rx="10.5" ry="3.5" transform="rotate(-20 12 12)"/>
                    </svg>
                    <span class="like-count">${likes || 0}</span>
                </button>
            </div>
        </div>
    `;

    const likeButton = li.querySelector('.like-btn');

    // already at the limit when the feed loads? switch the button off
    if ((likes || 0) >= MAX_LIKES) {
        likeButton.disabled = true;
    }

    likeButton.addEventListener('click', () => {
        likeChirp(id, likeButton);
    });

    return li;
}


async function likeChirp(id, btn) {
    const count = btn.querySelector('.like-count');

    // stop here if the post already has 20 likes
    if (Number(count.textContent) >= MAX_LIKES) {
        btn.disabled = true;
        return;
    }

    count.textContent = Number(count.textContent) + 1;
    btn.classList.add('is-liked');

    // this click reached 20: switch the button off
    if (Number(count.textContent) >= MAX_LIKES) {
        btn.disabled = true;
    }


    try {
        const response = await fetch(`${url}/${id}/like`, {
            method: 'POST'
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
    } catch (error) {
        count.textContent = Number(count.textContent) - 1;
        btn.disabled = false;   // the like failed, so it's below 20 again
        console.error(error);
    }
}



inputBox.addEventListener('submit', async function (event) {
    event.preventDefault();   

    const content = textBox.value.trim();
    if (!content) return;     

    const foundTag = content.match(/#\w+/);

    const isAnonymous = anonymousBox.checked;

    const newChirp = {
        author_name: isAnonymous ? 'Anonymous' : myName,
        author_avatar: isAnonymous ? anonAvatar : myAvatar,
        content: content,
        sentiment: selectedButton || undefined,
        tag: foundTag ? foundTag[0].slice(1) : undefined,
        is_anonymous: isAnonymous
    };

    loading(true);
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newChirp)
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'HTTP ' + response.status);

   
        textBox.value = '';
        counter.textContent = '0 / 280';
        emoji.forEach(function (b) {
            b.classList.remove('is-selected');
        });
        selectedButton = '';


        if (anonymousBox.checked) {
            anonAvatar = randomAnonAvatar();
            avatar.src = anonAvatar;
        }

        
        fetchChirps();
    } catch (error) {
        console.error(error);
    } finally {
        loading(false);
        button.disabled = textBox.value.length === 0; 
    }
});

// ===== START: these lines RUN things, so they go last =====
useSession(loadSavedSession());   // who is signed in? (needs everything above to exist)
fetchChirps();                    // get the posts
