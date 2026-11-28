// postbox.js · Part 3 · Faryal · Post box
// Your JavaScript goes here.
const url = `https://hyperchirp.vercel.app/api/chirps`;
const inputBox = document.querySelector('#post-form');
const textBox = document.querySelector('#post-text');
const emoji = document.querySelectorAll('.mood');
const counter = document.querySelector('#char-count');
const button = document.querySelector('#post-button');
const feed = document.querySelector('#post-list');
const emptyMessage = document.querySelector('#empty-message')
const currentUser = document.querySelector('#current-user');
const avatar = document.querySelector('.postbox-avatar')

// console.log(inputBox, textBox, emoji, counter, button, feed, emptyMessage, currentUser, avatar);

if (textBox.value.length === 0) {
    button.disabled = true;
}
else { 
    button.disabled = false;
}

//counter function
textBox.addEventListener ( 'input', function () {
    counter.textContent = textBox.value.length + ' / 280';
    //launch button greyed out
    if (textBox.value.length === 0) {
        button.disabled = true;
    }
    else { 
        button.disabled = false;
    }
});

//emoji selection
let selectedButton='';
emoji.forEach(function (button) {
button.addEventListener('click', function() {
emoji.forEach(function (b) {
b.classList.remove ('is-selected');
});
button.classList.add('is-selected');
selectedButton = button.dataset.mood;
});
});

//removed the default behavior of launch button
inputBox.addEventListener('submit', function (event) {
    event.preventDefault();

});

//package the 


// async function fetchChirps() {
//     try {
//         const response = await fetch(url())
//         if(!response.ok) throw new Error("http", response.status)
//         const chirps = await response.json();
//         renderChirps(chirps);
//         loading(false);
//     }catch(error) {
//         console.error(error);
//     }
// }

// async function likeChirp(id, btn) {
//     try {
//         const response = await fetch(`
//             https://hyperchirp.vercel.app/api/chirps/${id}/like`
//             , {
//                 method: 'POST'
//             }
//         )
//         if(!response.ok) throw new Error("http", response.status)
//         const chirp = await response.json(); 
//         btn.innerHTML = `❤️ ${chirp.likes}`
//         btn.style.disable = true;
//     } catch (error){
//         console.error(error);
// }
// }

// function renderCard (chirp) {
//     const {author_name, content, likes, id} = chirp;
//     const div = document.createElement('div');
//     div.classList.add('chirp')
//     div.innerHTML = `
//             <h3>${author_name}</h3>
//             <p>${content}</p>
//             <button data-id="${id}" class="like-btn">❤️ ${likes}</button>
//     `
//     return div;
// }

// function renderChirps (chirps) {
//     chirps.forEach(chirp => {
//         chirpsContainer.appendChild(renderCard(chirp))
//     })
//     document.querySelectorAll('.like-btn').forEach((btn) => {
//         btn.addEventListener('click', () => {
//             likeChirp(btn.dataset.id, btn);
//         });
//     })
// }


// function loading(state) {
//     loader.style.opacity = state ? 1 : 0;
//     button.style.disable = state
// }

// function handleClick() {
//     loading(true);
//     chirpsContainer.innerHTML = ''
//     fetchChirps()
// }

// button.addEventListener('click', handleClick);
