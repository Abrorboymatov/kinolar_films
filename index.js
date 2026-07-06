let API_KEY = 'dcea1fd7b3e65d34387ad6de7ef9cc5e' ;

// Sahifa raqami bilan ishlash uchun linklarni oxirini ochiq qoldiramiz
let tokenTop = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`
let tokenPopular =`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
let tokenUpComing =`https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`

const appendDiv = document.querySelector(".append");
const btns = document.querySelectorAll(".btns");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
const title = document.querySelector(".title")

const searchInput = document.querySelector("#search"); // qidiruv uchun
const minPrice = document.querySelector("#min"); // minimum reyting
const maxPrice = document.querySelector("#max"); // maksimum reyting
const scoreInput = document.querySelector("#score"); // aniq reyting

let movieType = "top_rated";

async function getMovies(movieType, page = 1) { // default sahifa 1

    appendDiv.innerHTML = null;
    
    // Tanlangan turga qarab API linkini olish va unga sahifani biriktirish
    let apiBase = movieType == "top_rated" ? tokenTop : movieType == "popular" ? tokenPopular : tokenUpComing;
    let api = `${apiBase}&page=${page}`; 

    let movies = await axios.get(api)
    movies = movies.data.results;
  
    for (const movie of movies) {
        appendDiv.innerHTML += `
           <div class="movie">
                <img src="https://image.tmdb.org/t/p/w500/${movie.backdrop_path}" alt="${movie.title}">
   
               <div class="movie-info">
                   <h3>${movie.title}</h3>
                   <span class="orange">${movie.vote_average}</span>
                </div>
                <span class="date">${movie.release_date}</span> 
            </div>
        `;
    }
}

btns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        movieType = e.target.value;
        // Yangi kategoriya bosilganda sahifani 1-dan boshlaymiz
        title.textContent = 1; 
        window.localStorage.setItem("title", 1);
        getMovies(movieType, 1);
    })
})

next.addEventListener("click", () => {
    let page = window.localStorage.getItem("title") || 1;
    page = +page + 1;
    title.textContent = page;
    window.localStorage.setItem("title", page); // Yangi sahifani saqlash
    getMovies(movieType, page);
})
prev.addEventListener("click", () => {
    let page = window.localStorage.getItem("title") || 1;
    if (page > 1) {
        page = +page - 1;
    title.textContent = page;
    window.localStorage.setItem("title", page); // Yangi sahifani saqlash
    getMovies(movieType, page);
    }

    else {
        return
    }
   
})

// Filtrlash funksiyasi
function filterMovies(movies) {
    let filtered = movies.filter(movie => {
        // 1. Qidiruv (nomi bo'yicha)
        let searchMatch = movie.title.toLowerCase().includes(searchInput.value.toLowerCase());
        
        // 2. Reyting (min va max bo'yicha)
        let min = parseFloat(minPrice.value) || 0;
        let max = parseFloat(maxPrice.value) || 10;
        let scoreMatch = movie.vote_average >= min && movie.vote_average <= max;

        // 3. Score (aniq reyting bo'yicha - agar kiritilgan bo'lsa)
        let exactScore = scoreInput.value ? Math.floor(movie.vote_average) == scoreInput.value : true;

        return searchMatch && scoreMatch && exactScore;
    });

    displayMovies(filtered); // Filtrlanganlarni ekranga chiqarish
}

// Ekranga chiqarish qismi (buni alohida funksiya qilish kodni toza saqlaydi)
function displayMovies(movies) {
    appendDiv.innerHTML = "";
    movies.forEach(movie => {
        appendDiv.innerHTML += `
           <div class="movie">
                <img src="https://image.tmdb.org/t/p/w500/${movie.backdrop_path}" alt="${movie.title}">
               <div class="movie-info">
                   <h3>${movie.title}</h3>
                   <span class="orange">${movie.vote_average}</span>
                </div>
                <span class="date">${movie.release_date}</span> 
            </div>
        `;
    });
}






let allMovies = []; // API'dan kelgan barcha kinolarni saqlash uchun

async function getMovies(movieType, page = 1) {
    let apiBase = movieType == "top_rated" ? tokenTop : movieType == "popular" ? tokenPopular : tokenUpComing;
    let api = `${apiBase}&page=${page}`; 

    let response = await axios.get(api);
    allMovies = response.data.results; // Global o'zgaruvchiga saqlaymiz
    
    filterMovies(allMovies); // Dastlabki chiqarish
}

// Inputlarga quloq solish
[searchInput, minPrice, maxPrice, scoreInput].forEach(input => {
    input.addEventListener("input", () => {
        filterMovies(allMovies);
    });
});






// Dasturni ishga tushirish
getMovies(movieType);









